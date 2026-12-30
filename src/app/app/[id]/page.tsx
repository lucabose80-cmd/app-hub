import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppHubClient } from "@/components/AppHubClient";
import { APPS, getAppById } from "@/config/apps";
import { getAppPagePath } from "@/lib/app-page";
import { getHubPageData } from "@/lib/hub-data";

export function generateStaticParams() {
  return APPS.map((app) => ({ id: app.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/app/[id]">): Promise<Metadata> {
  const app = getAppById((await params).id);
  if (!app) return {};

  const title = `${app.name} — Android-APK & Web-App`;
  return {
    title,
    description: app.description,
    openGraph: {
      title,
      description: app.description,
      url: getAppPagePath(app.id),
      type: "website",
      locale: "de_DE",
    },
  };
}

/** Ziel aller Update-Links: zeigt nur die App, aus der man kommt. */
export default async function SingleAppPage({
  params,
}: PageProps<"/app/[id]">) {
  const app = getAppById((await params).id);
  if (!app) redirect("/");

  const { items, fetchedAtFormatted, currentYear } = await getHubPageData();

  return (
    <AppHubClient
      items={items.filter((item) => item.app.id === app.id)}
      fetchedAtFormatted={fetchedAtFormatted}
      currentYear={currentYear}
      singleApp
    />
  );
}
