import type { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { getAppPagePath } from "@/lib/app-page";
import { fetchAllAppsWithReleases } from "@/lib/github";
import { resolveSiteOrigin } from "@/lib/site-url";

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

export async function GET(request: NextRequest) {
  const startedAt = performance.now();
  let outcome: "success" | "error" = "error";

  try {
    const origin = resolveSiteOrigin(request);
    const items = await fetchAllAppsWithReleases();

    const apps = items.map(({ app, release }) => ({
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
      updatePageUrl: `${origin}${getAppPagePath(app.id)}?update=1`,
      webUrl: app.webUrl ?? null,
      testProgramOnly: Boolean(app.testProgramOnly),
      sha256: release.sha256,
      releaseNotes: release.releaseNotes,
      isFallback: release.isFallback,
    }));

    outcome = "success";

    return Response.json(
      {
        generatedAt: new Date().toISOString(),
        apps,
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
    metric("update_api.request", 1, { route: "apps_list", outcome });
    metric("update_api.duration_ms", performance.now() - startedAt, {
      route: "apps_list",
    });
  }
}
