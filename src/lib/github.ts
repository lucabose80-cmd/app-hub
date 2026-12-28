import { cacheLife, cacheTag } from "next/cache";
import { metric } from "@vercel/functions";
import { APPS, type AppConfig } from "@/config/apps";
import {
  extractSha256,
  extractVersion,
  extractVersionCode,
  formatFileSizeMb,
  formatGermanDate,
  formatGermanShortDate,
  pickLatestIsoDate,
  sanitizeCurrentVersion,
} from "@/lib/version";

interface GitHubReleaseAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
  updated_at?: string;
  digest?: string | null;
}

interface GitHubReleaseResponse {
  name?: string | null;
  tag_name?: string | null;
  html_url?: string | null;
  body?: string | null;
  published_at?: string | null;
  assets?: GitHubReleaseAsset[];
}

export interface ReleaseData {
  /** Version des APK-Builds, z. B. "v1.1.9" */
  version: string | null;
  /** Version der App-Inhalte, die auch in den Einstellungen der App steht */
  appVersion: string | null;
  /** Neuerungen der aktuellen App-Version, falls die App sie mitliefert */
  changes: string[];
  versionCode: number | null;
  updatedAt: string | null;
  updatedAtFormatted: string | null;
  updatedAtShortFormatted: string | null;
  sizeBytes: number | null;
  sizeLabel: string | null;
  downloadUrl: string;
  releaseUrl: string;
  releaseTitle: string | null;
  releaseNotes: string | null;
  sha256: string | null;
  isFallback: boolean;
}

export interface AppWithRelease {
  app: AppConfig;
  release: ReleaseData;
}

interface AppManifest {
  appVersion: string | null;
  changes: string[];
}

const EMPTY_MANIFEST: AppManifest = { appVersion: null, changes: [] };

/** Liest App-Version und Neuerungen aus dem Update-Manifest der Web-App. */
async function fetchAppManifest(app: AppConfig): Promise<AppManifest> {
  if (!app.webUrl) return EMPTY_MANIFEST;
  try {
    const response = await fetch(new URL("/ota-manifest.json", app.webUrl), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return EMPTY_MANIFEST;
    const payload = (await response.json()) as {
      appVersion?: unknown;
      changes?: unknown;
    };
    return {
      appVersion:
        typeof payload.appVersion === "string"
          ? sanitizeCurrentVersion(payload.appVersion)
          : null,
      changes: Array.isArray(payload.changes)
        ? payload.changes
            .filter((item): item is string => typeof item === "string")
            .slice(0, 12)
        : [],
    };
  } catch {
    return EMPTY_MANIFEST;
  }
}

function buildFallbackRelease(
  app: AppConfig,
  manifest: AppManifest,
): ReleaseData {
  return {
    ...manifest,
    version: null,
    versionCode: null,
    updatedAt: null,
    updatedAtFormatted: null,
    updatedAtShortFormatted: null,
    sizeBytes: null,
    sizeLabel: null,
    downloadUrl: app.directDownloadUrl,
    releaseUrl: `https://github.com/${app.githubRepo}/releases/tag/${app.releaseTag}`,
    releaseTitle: null,
    releaseNotes: null,
    sha256: null,
    isFallback: true,
  };
}

function ensureSafeGitHubUrl(
  candidate: string | null | undefined,
  fallback: string,
): string {
  if (!candidate) return fallback;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "https:" && parsed.hostname === "github.com") {
      return parsed.toString();
    }
  } catch {
    // Fall back on malformed URL
  }
  return fallback;
}

function selectApkAsset(
  assets: GitHubReleaseAsset[] | undefined,
  expectedName: string,
): GitHubReleaseAsset | undefined {
  if (!Array.isArray(assets) || assets.length === 0) return undefined;

  const exact = assets.find((asset) => asset.name === expectedName);
  if (exact) return exact;

  const expectedLower = expectedName.toLowerCase();
  const caseInsensitive = assets.find(
    (asset) => asset.name?.toLowerCase() === expectedLower,
  );
  if (caseInsensitive) return caseInsensitive;

  return assets.find((asset) => asset.name?.toLowerCase().endsWith(".apk"));
}

export async function fetchAppRelease(app: AppConfig): Promise<ReleaseData> {
  "use cache";
  cacheLife("releases");
  cacheTag("github-releases", `release-${app.id}`);

  const startedAt = performance.now();
  const endpoint = `https://api.github.com/repos/${app.githubRepo}/releases/tags/${app.releaseTag}`;

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "app-hub-vercel",
  };

  const githubToken = process.env.GITHUB_TOKEN;
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }

  const manifestPromise = fetchAppManifest(app);
  let outcome: "success" | "rate_limited" | "error" = "error";

  try {
    const response = await fetch(endpoint, {
      headers,
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      outcome =
        response.status === 403 || response.status === 429
          ? "rate_limited"
          : "error";
      return buildFallbackRelease(app, await manifestPromise);
    }

    const payload = (await response.json()) as GitHubReleaseResponse;
    const asset = selectApkAsset(payload.assets, app.assetName);

    const releaseBody =
      typeof payload.body === "string" && payload.body.trim().length > 0
        ? payload.body.trim()
        : null;
    const releaseTitle =
      typeof payload.name === "string" && payload.name.trim().length > 0
        ? payload.name.trim()
        : null;

    const updatedAt = pickLatestIsoDate(
      asset?.updated_at,
      payload.published_at,
    );
    const sizeBytes =
      typeof asset?.size === "number" && asset.size > 0 ? asset.size : null;

    const fallbackReleaseUrl = `https://github.com/${app.githubRepo}/releases/tag/${app.releaseTag}`;

    outcome = "success";

    return {
      ...(await manifestPromise),
      version: extractVersion(
        releaseTitle,
        releaseBody,
        payload.tag_name ?? app.releaseTag,
      ),
      versionCode: extractVersionCode(releaseBody),
      updatedAt,
      updatedAtFormatted: formatGermanDate(updatedAt),
      updatedAtShortFormatted: formatGermanShortDate(updatedAt),
      sizeBytes,
      sizeLabel: formatFileSizeMb(sizeBytes),
      downloadUrl: ensureSafeGitHubUrl(
        asset?.browser_download_url,
        app.directDownloadUrl,
      ),
      releaseUrl: ensureSafeGitHubUrl(payload.html_url, fallbackReleaseUrl),
      releaseTitle,
      releaseNotes: releaseBody,
      sha256: extractSha256(asset?.digest, releaseBody),
      isFallback: false,
    };
  } catch {
    outcome = "error";
    return buildFallbackRelease(app, await manifestPromise);
  } finally {
    metric("github_release.fetch", 1, { app: app.id, outcome });
    metric("github_release.duration_ms", performance.now() - startedAt, {
      app: app.id,
    });
  }
}

export async function fetchAllAppsWithReleases(): Promise<AppWithRelease[]> {
  "use cache";
  cacheLife("releases");
  cacheTag("github-releases");

  const releases = await Promise.all(APPS.map((app) => fetchAppRelease(app)));
  return APPS.map((app, index) => ({
    app,
    release: releases[index],
  }));
}
