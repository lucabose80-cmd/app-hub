import type { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { getAppById } from "@/config/apps";
import { fetchAppRelease } from "@/lib/github";
import { resolveSiteOrigin } from "@/lib/site-url";
import { isUpdateAvailable, normalizeVersionLabel } from "@/lib/version";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const startedAt = performance.now();
  let outcome: "success" | "not_found" | "error" = "error";

  try {
    const { id } = await params;
    const app = getAppById(id);

    if (!app) {
      outcome = "not_found";
      return Response.json(
        { error: "App nicht gefunden", id },
        {
          status: 404,
          headers: CORS_HEADERS,
        },
      );
    }

    const release = await fetchAppRelease(app);
    const origin = resolveSiteOrigin(request);
    const searchParams = request.nextUrl.searchParams;

    const currentParam = searchParams.get("current")?.trim() || null;
    const currentCodeParam = searchParams.get("currentCode")?.trim() || null;
    const parsedCode = currentCodeParam
      ? Number.parseInt(currentCodeParam, 10)
      : null;
    const currentVersionCode =
      parsedCode !== null && Number.isSafeInteger(parsedCode) && parsedCode > 0
        ? parsedCode
        : null;

    const hasVersionCheckInput =
      currentParam !== null || currentVersionCode !== null;

    const updateAvailable = hasVersionCheckInput
      ? isUpdateAvailable({
          currentVersion: currentParam,
          currentVersionCode,
          latestVersion: release.version,
          latestVersionCode: release.versionCode,
        })
      : null;

    outcome = "success";

    return Response.json(
      {
        id: app.id,
        name: app.name,
        tagline: app.tagline,
        category: app.category,
        minAndroid: app.minAndroid ?? null,
        latestVersion: release.version,
        versionCode: release.versionCode,
        updatedAt: release.updatedAt,
        sizeBytes: release.sizeBytes,
        sizeLabel: release.sizeLabel,
        downloadUrl: release.downloadUrl,
        releaseUrl: release.releaseUrl,
        updatePageUrl: `${origin}/?app=${encodeURIComponent(app.id)}&update=1`,
        webUrl: app.webUrl ?? null,
        sha256: release.sha256,
        releaseNotes: release.releaseNotes,
        isFallback: release.isFallback,
        ...(hasVersionCheckInput
          ? {
              updateCheck: {
                currentVersion: currentParam
                  ? normalizeVersionLabel(currentParam)
                  : null,
                currentVersionCode,
                updateAvailable,
              },
            }
          : {}),
      },
      {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      },
    );
  } catch {
    outcome = "error";
    return Response.json(
      { error: "Release-Daten konnten nicht geladen werden." },
      {
        status: 500,
        headers: CORS_HEADERS,
      },
    );
  } finally {
    metric("update_api.request", 1, { route: "app_detail", outcome });
    metric("update_api.duration_ms", performance.now() - startedAt, {
      route: "app_detail",
    });
  }
}
