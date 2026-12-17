import { AppHubClient } from "@/components/AppHubClient";
import { getHubPageData } from "@/lib/hub-data";

export default async function HomePage() {
  const { items, fetchedAtFormatted, currentYear } = await getHubPageData();

  return (
    <AppHubClient
      items={items}
      fetchedAtFormatted={fetchedAtFormatted}
      currentYear={currentYear}
    />
  );
}
