const SEMVER_IN_TITLE_RE = /\bv?(\d+\.\d+(?:\.\d+)*)\b/i;
const SEMVER_IN_BODY_RE = /\bv(\d+\.\d+(?:\.\d+)*)\b/i;
const VERSION_CODE_RE = /versionCode\s*[:=]?\s*(\d+)/i;
const SHA256_DIGEST_RE = /^(?:sha256:)?([a-f0-9]{64})$/i;
const SHA256_BODY_RE = /sha-?256[:=\s`]*([a-f0-9]{64})/i;
const SEMVER_PARTS_RE = /^v?(\d+(?:\.\d+)*)/i;

const GENERIC_TAGS = new Set(["latest", "android-latest", "apk-latest"]);

const GERMAN_DATE_FORMATTER = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Berlin",
});

const GERMAN_SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "short",
  timeZone: "Europe/Berlin",
});

const GERMAN_MB_FORMATTER = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const STRICT_CURRENT_VERSION_RE =
  /^[vV]?\d+(?:\.\d+){0,3}(?:-[0-9A-Za-z.-]+)?$/;
const STRICT_VERSION_CODE_RE = /^\d{1,9}$/;

export function normalizeVersionLabel(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  return /^[vV]/.test(trimmed) ? `v${trimmed.slice(1)}` : `v${trimmed}`;
}

export function sanitizeCurrentVersion(
  raw: string | null | undefined,
): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > 24) return null;
  if (!STRICT_CURRENT_VERSION_RE.test(trimmed)) return null;
  return normalizeVersionLabel(trimmed);
}

export function sanitizeVersionCode(
  raw: string | null | undefined,
): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!STRICT_VERSION_CODE_RE.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export function extractVersion(
  releaseName: string | null | undefined,
  releaseBody: string | null | undefined,
  tagName: string | null | undefined,
): string | null {
  if (releaseName) {
    const titleMatch = releaseName.match(SEMVER_IN_TITLE_RE);
    if (titleMatch?.[1]) {
      return `v${titleMatch[1]}`;
    }
  }

  if (releaseBody) {
    const bodyMatch = releaseBody.match(SEMVER_IN_BODY_RE);
    if (bodyMatch?.[1]) {
      return `v${bodyMatch[1]}`;
    }
  }

  if (tagName) {
    const cleanTag = tagName.trim();
    if (cleanTag && !GENERIC_TAGS.has(cleanTag.toLowerCase())) {
      const tagMatch = cleanTag.match(SEMVER_IN_TITLE_RE);
      if (tagMatch?.[1]) {
        return `v${tagMatch[1]}`;
      }
      return cleanTag;
    }
  }

  return null;
}

export function extractVersionCode(
  releaseBody: string | null | undefined,
): number | null {
  if (!releaseBody) return null;
  const match = releaseBody.match(VERSION_CODE_RE);
  if (!match?.[1]) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export function extractSha256(
  assetDigest: string | null | undefined,
  releaseBody: string | null | undefined,
): string | null {
  if (assetDigest) {
    const digestMatch = assetDigest.trim().match(SHA256_DIGEST_RE);
    if (digestMatch?.[1]) {
      return digestMatch[1].toLowerCase();
    }
  }

  if (releaseBody) {
    const bodyMatch = releaseBody.match(SHA256_BODY_RE);
    if (bodyMatch?.[1]) {
      return bodyMatch[1].toLowerCase();
    }
  }

  return null;
}

export function pickLatestIsoDate(
  ...candidates: Array<string | null | undefined>
): string | null {
  let latestTimestamp = -1;
  let latestIso: string | null = null;

  for (const candidate of candidates) {
    if (!candidate) continue;
    const timestamp = Date.parse(candidate);
    if (Number.isFinite(timestamp) && timestamp > latestTimestamp) {
      latestTimestamp = timestamp;
      latestIso = new Date(timestamp).toISOString();
    }
  }

  return latestIso;
}

export function formatGermanDate(
  isoString: string | null | undefined,
): string | null {
  if (!isoString) return null;
  const timestamp = Date.parse(isoString);
  if (!Number.isFinite(timestamp)) return null;
  return GERMAN_DATE_FORMATTER.format(new Date(timestamp));
}

export function formatGermanShortDate(
  isoString: string | null | undefined,
): string | null {
  if (!isoString) return null;
  const timestamp = Date.parse(isoString);
  if (!Number.isFinite(timestamp)) return null;
  return GERMAN_SHORT_DATE_FORMATTER.format(new Date(timestamp));
}

export function formatFileSizeMb(
  bytes: number | null | undefined,
): string | null {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const megabytes = bytes / (1024 * 1024);
  return `${GERMAN_MB_FORMATTER.format(megabytes)} MB`;
}

function parseSemverParts(version: string | null | undefined): number[] | null {
  if (!version) return null;
  const match = version.trim().match(SEMVER_PARTS_RE);
  if (!match?.[1]) return null;
  const parts = match[1].split(".").map((part) => Number.parseInt(part, 10));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
  return parts;
}

export function isUpdateAvailable({
  currentVersion,
  currentVersionCode,
  latestVersion,
  latestVersionCode,
}: {
  currentVersion?: string | null;
  currentVersionCode?: number | null;
  latestVersion?: string | null;
  latestVersionCode?: number | null;
}): boolean | null {
  if (
    typeof currentVersionCode === "number" &&
    Number.isFinite(currentVersionCode) &&
    currentVersionCode > 0 &&
    typeof latestVersionCode === "number" &&
    Number.isFinite(latestVersionCode) &&
    latestVersionCode > 0
  ) {
    return latestVersionCode > currentVersionCode;
  }

  const currentParts = parseSemverParts(currentVersion);
  const latestParts = parseSemverParts(latestVersion);
  if (!currentParts || !latestParts) return null;

  const length = Math.max(currentParts.length, latestParts.length);
  for (let i = 0; i < length; i += 1) {
    const a = currentParts[i] ?? 0;
    const b = latestParts[i] ?? 0;
    if (b > a) return true;
    if (b < a) return false;
  }

  return false;
}
