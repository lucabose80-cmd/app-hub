import { cacheLife, cacheTag } from "next/cache";
import { fetchAllAppsWithReleases, type AppWithRelease } from "@/lib/github";
import { generateQrDataUri } from "@/lib/qr";
import { formatGermanDate } from "@/lib/version";

export interface HubAppItem extends AppWithRelease {
  qrDataUri: string;
}

export interface HubPageData {
  items: HubAppItem[];
  fetchedAtIso: string;
  fetchedAtFormatted: string | null;
  currentYear: number;
}

export async function getHubPageData(): Promise<HubPageData> {
  "use cache";
  cacheLife("releases");
  cacheTag("github-releases", "qr-codes");

  const appsWithReleases = await fetchAllAppsWithReleases();
  const qrDataUris = await Promise.all(
    appsWithReleases.map((item) => generateQrDataUri(item.release.downloadUrl)),
  );

  const now = new Date();
  const fetchedAtIso = now.toISOString();

  return {
    items: appsWithReleases.map((item, index) => ({
      ...item,
      qrDataUri: qrDataUris[index],
    })),
    fetchedAtIso,
    fetchedAtFormatted: formatGermanDate(fetchedAtIso),
    currentYear: now.getFullYear(),
  };
}
