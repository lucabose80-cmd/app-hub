import { Suspense } from "react";
import { Smartphone } from "lucide-react";
import { AppCard } from "@/components/AppCard";
import { InstallGuide } from "@/components/InstallGuide";
import {
  UpdateRedirectBanner,
  type BannerAppSummary,
} from "@/components/UpdateRedirectBanner";
import { getHubPageData } from "@/lib/hub-data";

export default async function HomePage() {
  const { items, fetchedAtFormatted, currentYear } = await getHubPageData();

  const bannerApps: BannerAppSummary[] = items.map(({ app, release }) => ({
    id: app.id,
    name: app.name,
    iconPath: app.iconPath,
    accent: app.accent,
    version: release.version,
    versionCode: release.versionCode,
    sizeLabel: release.sizeLabel,
    downloadUrl: release.downloadUrl,
    assetName: app.assetName,
  }));

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Kompakte obere Navigation */}
      <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#090a0d]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-zinc-100"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
              <Smartphone
                className="h-4 w-4 text-zinc-200"
                aria-hidden="true"
              />
            </span>
            <span>App-Hub</span>
          </a>

          <nav
            aria-label="Seitennavigation"
            className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-medium text-zinc-400"
          >
            {items.map(({ app }) => (
              <a
                key={app.id}
                href={`#${app.id}`}
                className="whitespace-nowrap transition-colors hover:text-zinc-100"
              >
                {app.name}
              </a>
            ))}
            <a
              href="#installation"
              className="whitespace-nowrap transition-colors hover:text-zinc-100"
            >
              Installation
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Hero-Kopfbereich */}
        <section aria-labelledby="hero-title" className="mb-10 sm:mb-12 max-w-2xl">
          <h1
            id="hero-title"
            className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.1]"
          >
            Direkte Android-APKs, immer aktuell.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Alle eigenen Android-Apps zentral an einem Ort – direkt als
            unverpackte, fest signierte{" "}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-200">
              .apk
            </code>
            -Datei aus den offiziellen GitHub Releases, ohne Umwege und ohne
            Datenverlust bei Updates.
          </p>
        </section>

        {/* Kontextbezogenes In-App-Update-Banner bei ?app=...&update=1 */}
        <Suspense fallback={null}>
          <UpdateRedirectBanner apps={bannerApps} />
        </Suspense>

        {/* App-Showcase Grid */}
        <section aria-label="Verfügbare Android-Apps">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {items.map(({ app, release, qrDataUri }) => (
              <AppCard
                key={app.id}
                app={app}
                release={release}
                qrDataUri={qrDataUri}
              />
            ))}
          </div>
        </section>

        {/* Aufklappbarer 3-Schritte-Installations-Hinweis */}
        <InstallGuide />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {currentYear} App-Hub · Release-Daten automatisch über GitHub
            Releases synchronisiert
            {fetchedAtFormatted ? ` (Stand: ${fetchedAtFormatted})` : ""}
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/api/apps"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono transition-colors hover:text-zinc-300"
            >
              /api/apps
            </a>
            <a
              href="https://github.com/lucabose80-cmd/app-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-300"
            >
              GitHub Repo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
