import { cacheLife, cacheTag } from "next/cache";
import { fetchAllAppsWithReleases, type AppWithRelease } from "@/lib/github";
import { formatGermanDate } from "@/lib/version";

export interface HubPageData {
  items: AppWithRelease[];
  fetchedAtIso: string;
  fetchedAtFormatted: string | null;
  currentYear: number;
}

export async function getHubPageData(): Promise<HubPageData> {
  "use cache";
  cacheLife("releases");
  cacheTag("github-releases");

  const items = await fetchAllAppsWithReleases();
  const now = new Date();
  const fetchedAtIso = now.toISOString();

  return {
    items,
    fetchedAtIso,
    fetchedAtFormatted: formatGermanDate(fetchedAtIso),
    currentYear: now.getFullYear(),
  };
}
