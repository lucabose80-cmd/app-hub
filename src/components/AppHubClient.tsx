"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, Check, Download, Smartphone } from "lucide-react";
import { ACCENT_CLASSES } from "@/lib/accents";
import type { AppWithRelease } from "@/lib/github";
import { InstallGuide } from "@/components/InstallGuide";
import { ReleaseNotesMarkdown } from "@/components/ReleaseNotesMarkdown";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  UpdateRedirectBanner,
  type BannerAppSummary,
} from "@/components/UpdateRedirectBanner";

type HubView = "grid" | "list" | "spotlight";

interface AppHubClientProps {
  items: AppWithRelease[];
  fetchedAtFormatted: string | null;
  currentYear: number;
}

function UrlSelectedAppSync({
  validIds,
  onSelect,
}: {
  validIds: string[];
  onSelect: (id: string) => void;
}) {
  const searchParams = useSearchParams();
  const appParam = searchParams.get("app")?.trim().toLowerCase() ?? "";

  useEffect(() => {
    if (!appParam) return;
    const match = validIds.find((id) => id.toLowerCase() === appParam);
    if (match) {
      onSelect(match);
    }
  }, [appParam, validIds, onSelect]);

  return null;
}

function AppIcon({
  name,
  iconPath,
  sizeClass,
}: {
  name: string;
  iconPath?: string;
  sizeClass: string;
}) {
  if (iconPath) {
    return (
      <Image
        src={iconPath}
        alt={`${name} App-Icon`}
        width={64}
        height={64}
        className={`${sizeClass} shrink-0 rounded-2xl object-cover shadow-md`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} glass-inset flex shrink-0 items-center justify-center rounded-2xl`}
      aria-hidden="true"
    >
      <Smartphone className="h-6 w-6 text-[var(--text-secondary)]" />
    </div>
  );
}

export function AppHubClient({
  items,
  fetchedAtFormatted,
  currentYear,
}: AppHubClientProps) {
  const [view, setView] = useState<HubView>("grid");
  const [selectedAppId, setSelectedAppId] = useState<string>(
    items[0]?.app.id ?? "anipulse",
  );

  const activeItem =
    items.find((item) => item.app.id === selectedAppId) ?? items[0];
  const otherItems = items.filter(
    (item) => item.app.id !== activeItem?.app.id,
  );

  const validIds = items.map((item) => item.app.id);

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

  const activeColors = activeItem
    ? ACCENT_CLASSES[activeItem.app.accent]
    : ACCENT_CLASSES.emerald;

  return (
    <div
      className="spatial-canvas flex min-h-dvh flex-col text-[var(--text-primary)]"
      data-spotlight-accent={
        view === "spotlight" && activeItem ? activeItem.app.accent : undefined
      }
    >
      {/* Frosted Spatial Glass Header */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--header-bg)",
          borderColor: "var(--header-border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>App-Hub</span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Ansicht wechseln"
              className="inline-flex items-center gap-1 rounded-xl border p-0.5 text-xs"
              style={{
                backgroundColor: "var(--tab-track-bg)",
                borderColor: "var(--tab-track-border)",
              }}
            >
              {(
                [
                  { id: "grid", label: "Raster" },
                  { id: "list", label: "Liste" },
                  { id: "spotlight", label: "Spotlight" },
                ] as const
              ).map((tab) => {
                const isActive = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setView(tab.id)}
                    className="rounded-lg px-2.5 py-1 font-medium transition-colors cursor-pointer"
                    style={
                      isActive
                        ? {
                            backgroundColor: "var(--tab-active-bg)",
                            color: "var(--tab-active-fg)",
                          }
                        : {
                            color: "var(--tab-idle-fg)",
                          }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-7 px-4 py-7 sm:px-6 sm:py-11 lg:px-8">
        {/* Ruhiger Hero */}
        <section aria-labelledby="hero-title" className="max-w-2xl space-y-2.5">
          <h1
            id="hero-title"
            className="text-3xl font-semibold tracking-tight leading-[1.08] sm:text-5xl"
          >
            Direkte Android-APKs, immer aktuell.
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Alle eigenen Apps an einem Ort — ein Tipp zum Herunterladen, klare
            Update-Infos und nahtloses Drüberinstallieren ohne Datenverlust.
          </p>
        </section>

        {/* Kontextbezogener Update-Hinweis & URL-Auswahl bei ?app=...&update=1 */}
        <Suspense fallback={null}>
          <UrlSelectedAppSync
            validIds={validIds}
            onSelect={setSelectedAppId}
          />
          <UpdateRedirectBanner apps={bannerApps} />
        </Suspense>

        {/* 1. RASTER-ANSICHT (Default: echtes 2-Spalten-Raster auch am Handy!) */}
        {view === "grid" && activeItem ? (
          <section aria-label="Verfügbare Android-Apps im Raster">
            {/* MOBIL (<768px): 2-Spalten-Kacheln nebeneinander + Details direkt darunter */}
            <div className="space-y-4 md:hidden">
              <div className="grid grid-cols-2 gap-3">
                {items.map(({ app, release }) => {
                  const c = ACCENT_CLASSES[app.accent];
                  const isSelected = app.id === activeItem.app.id;

                  return (
                    <article
                      key={app.id}
                      id={app.id}
                      className={`glass-card flex flex-col justify-between gap-3 rounded-2xl p-3.5 transition-all ${
                        isSelected ? c.activeTileRing : "opacity-90"
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedAppId(app.id)}
                        className="w-full space-y-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] rounded-xl"
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <AppIcon
                            name={app.name}
                            iconPath={app.iconPath}
                            sizeClass="h-11 w-11"
                          />
                          <span className="glass-pill rounded-full px-2 py-0.5 font-mono text-xs font-semibold">
                            {release.version ?? "APK"}
                          </span>
                        </div>

                        <div>
                          <h2 className="truncate text-base font-semibold tracking-tight text-[var(--text-primary)]">
                            {app.name}
                          </h2>
                          <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                            {release.sizeLabel ?? "Direkt-APK"}
                            {release.updatedAtShortFormatted
                              ? ` · ${release.updatedAtShortFormatted}`
                              : ""}
                          </p>
                        </div>
                      </button>

                      <div className="space-y-1.5">
                        <a
                          href={release.downloadUrl}
                          download={app.assetName}
                          className={`hc-btn inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${c.primaryBtn}`}
                        >
                          <Download
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>APK laden</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedAppId(app.id)}
                          className={`w-full text-center text-xs cursor-pointer ${
                            isSelected
                              ? `${c.accentText} font-semibold`
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {isSelected ? "Details unten ✓" : "Update & Features"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Synchronisiertes Detail-Panel direkt unter dem 2-Spalten-Raster */}
              <section
                aria-label={`Details zu ${activeItem.app.name}`}
                className="glass-card space-y-4 rounded-[26px] p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <AppIcon
                      name={activeItem.app.name}
                      iconPath={activeItem.app.iconPath}
                      sizeClass="h-11 w-11"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-lg font-semibold text-[var(--text-primary)]">
                          {activeItem.app.name}
                        </h3>
                        {activeItem.release.version ? (
                          <span
                            className={`font-mono text-xs font-semibold ${activeColors.accentText}`}
                          >
                            {activeItem.release.version}
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {activeItem.app.tagline}
                      </p>
                    </div>
                  </div>

                  {activeItem.release.sizeLabel ? (
                    <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                      {activeItem.release.sizeLabel}
                    </span>
                  ) : null}
                </div>

                {activeItem.release.isFallback ? (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]">
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Direkt-Download (Offline-Fallback aktiv)</span>
                  </div>
                ) : null}

                <div
                  className={`space-y-2 rounded-2xl border p-3.5 ${activeColors.updateBox}`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${activeColors.accentText}`}
                  >
                    Was bringt das Update?
                  </p>
                  <ReleaseNotesMarkdown
                    body={activeItem.release.releaseNotes}
                    bulletClassName={activeColors.accentText}
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Features der App
                  </p>
                  <ul className="space-y-1.5">
                    {activeItem.app.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${activeColors.accentText}`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* DESKTOP (>=768px): Großzügige 2-/3-Spalten Spatial-Glass Karten */}
            <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
              {items.map(({ app, release }) => {
                const c = ACCENT_CLASSES[app.accent];

                return (
                  <article
                    key={app.id}
                    id={`${app.id}-desktop`}
                    className="glass-card flex flex-col justify-between gap-6 rounded-[28px] p-6 xl:p-7"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <AppIcon
                            name={app.name}
                            iconPath={app.iconPath}
                            sizeClass="h-14 w-14 xl:h-16 xl:w-16"
                          />
                          <div className="min-w-0">
                            <span
                              className={`inline-block text-xs font-semibold uppercase tracking-wider ${c.accentText}`}
                            >
                              {app.category}
                            </span>
                            <h2 className="mt-0.5 truncate text-xl xl:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                              {app.name}
                            </h2>
                            <p className="text-xs xl:text-sm text-[var(--text-muted)]">
                              {app.tagline}
                            </p>
                          </div>
                        </div>

                        <span className="glass-pill shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-semibold">
                          {release.version ?? "APK"}
                        </span>
                      </div>

                      {release.isFallback ? (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]">
                          <AlertTriangle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Direkt-Download (Offline-Fallback aktiv)</span>
                        </div>
                      ) : null}

                      <dl className="glass-inset grid grid-cols-3 gap-2 rounded-2xl p-3.5">
                        <div className="min-w-0">
                          <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            Version
                          </dt>
                          <dd className="mt-0.5 truncate font-mono text-xs xl:text-sm font-semibold text-[var(--text-primary)]">
                            {release.version ?? "Aktuell"}
                          </dd>
                        </div>
                        <div className="min-w-0">
                          <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            Aktualisiert
                          </dt>
                          <dd className="mt-0.5 font-mono text-xs xl:text-sm font-semibold text-[var(--text-primary)]">
                            {release.updatedAtFormatted ?? "Aktuell"}
                          </dd>
                        </div>
                        <div className="min-w-0">
                          <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            Größe
                          </dt>
                          <dd className="mt-0.5 truncate font-mono text-xs xl:text-sm font-semibold text-[var(--text-primary)]">
                            {release.sizeLabel ?? "Direkt-APK"}
                          </dd>
                        </div>
                      </dl>

                      <a
                        href={release.downloadUrl}
                        download={app.assetName}
                        className={`hc-btn flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${c.primaryBtn}`}
                      >
                        <Download
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          APK herunterladen
                          {release.sizeLabel ? ` · ${release.sizeLabel}` : ""}
                        </span>
                      </a>

                      <div
                        className={`space-y-2 rounded-2xl border p-4 ${c.updateBox}`}
                      >
                        <p
                          className={`text-xs font-semibold uppercase tracking-wider ${c.accentText}`}
                        >
                          Was bringt das Update?
                        </p>
                        <ReleaseNotesMarkdown
                          body={release.releaseNotes}
                          bulletClassName={c.accentText}
                        />
                      </div>

                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Features der App
                        </p>
                        <ul className="space-y-2">
                          {app.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${c.accentText}`}
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* 2. LISTEN-ANSICHT */}
        {view === "list" ? (
          <section
            aria-label="Verfügbare Android-Apps als Liste"
            className="space-y-5"
          >
            {items.map(({ app, release }) => {
              const c = ACCENT_CLASSES[app.accent];
              return (
                <article
                  key={app.id}
                  className="glass-card rounded-[28px] p-5 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="flex flex-col justify-between gap-5 lg:col-span-4">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3.5">
                          <AppIcon
                            name={app.name}
                            iconPath={app.iconPath}
                            sizeClass="h-14 w-14"
                          />
                          <div>
                            <span
                              className={`text-xs font-semibold uppercase tracking-wider ${c.accentText}`}
                            >
                              {app.category}
                            </span>
                            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                              {app.name}
                            </h2>
                            <p className="text-xs text-[var(--text-muted)]">
                              {app.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 font-mono text-xs">
                          <span className="glass-pill rounded-full px-2.5 py-1">
                            {release.version ?? "Aktuell"}
                          </span>
                          {release.updatedAtFormatted ? (
                            <span className="glass-pill rounded-full px-2.5 py-1">
                              {release.updatedAtFormatted}
                            </span>
                          ) : null}
                          {release.sizeLabel ? (
                            <span className="glass-pill rounded-full px-2.5 py-1">
                              {release.sizeLabel}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <a
                        href={release.downloadUrl}
                        download={app.assetName}
                        className={`hc-btn flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${c.primaryBtn}`}
                      >
                        <Download
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>APK herunterladen</span>
                      </a>
                    </div>

                    <div className="space-y-5 lg:col-span-8">
                      <div
                        className={`space-y-2 rounded-2xl border p-4 ${c.updateBox}`}
                      >
                        <p
                          className={`text-xs font-semibold uppercase tracking-wider ${c.accentText}`}
                        >
                          Was bringt das Update
                          {release.version ? ` (${release.version})` : ""}?
                        </p>
                        <ReleaseNotesMarkdown
                          body={release.releaseNotes}
                          bulletClassName={c.accentText}
                        />
                      </div>

                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Features der App
                        </p>
                        <ul className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                          {app.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${c.accentText}`}
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        ) : null}

        {/* 3. SPOTLIGHT-ANSICHT */}
        {view === "spotlight" && activeItem ? (
          <section
            aria-label="App im Spotlight"
            className="space-y-6"
          >
            {/* Zentriertes Glass App-Switcher Dock */}
            <div className="flex justify-center">
              <div
                role="group"
                aria-label="App im Spotlight wählen"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border p-1.5 backdrop-blur-xl"
                style={{
                  backgroundColor: "var(--tab-track-bg)",
                  borderColor: "var(--tab-track-border)",
                }}
              >
                {items.map(({ app, release }) => {
                  const isActive = app.id === activeItem.app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedAppId(app.id)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer"
                      style={
                        isActive
                          ? {
                              backgroundColor: "var(--tab-active-bg)",
                              color: "var(--tab-active-fg)",
                            }
                          : {
                              color: "var(--tab-idle-fg)",
                            }
                      }
                    >
                      <AppIcon
                        name={app.name}
                        iconPath={app.iconPath}
                        sizeClass="h-5 w-5"
                      />
                      <span>{app.name}</span>
                      {release.version ? (
                        <span className="font-mono text-xs opacity-75">
                          {release.version}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <article className="glass-card rounded-[30px] p-5 sm:p-9">
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <AppIcon
                      name={activeItem.app.name}
                      iconPath={activeItem.app.iconPath}
                      sizeClass="h-16 w-16"
                    />
                    <div>
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider ${activeColors.accentText}`}
                      >
                        {activeItem.app.category}
                      </span>
                      <h2 className="mt-0.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {activeItem.app.name}
                      </h2>
                      <p className="text-sm text-[var(--text-muted)]">
                        {activeItem.app.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeItem.app.description}
                  </p>

                  <dl className="glass-inset grid grid-cols-3 gap-2.5 rounded-2xl p-3.5">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        Version
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {activeItem.release.version ?? "Aktuell"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        Datum
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {activeItem.release.updatedAtShortFormatted ??
                          "Aktuell"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        Größe
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {activeItem.release.sizeLabel ?? "Direkt-APK"}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={activeItem.release.downloadUrl}
                    download={activeItem.app.assetName}
                    className={`hc-btn flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold transition-colors shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 ${activeColors.primaryBtn}`}
                  >
                    <Download
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      APK herunterladen
                      {activeItem.release.sizeLabel
                        ? ` · ${activeItem.release.sizeLabel}`
                        : ""}
                    </span>
                  </a>
                </div>

                <div className="flex flex-col justify-between gap-5 lg:col-span-7">
                  <div className="space-y-5">
                    <div
                      className={`space-y-2.5 rounded-2xl border p-5 ${activeColors.updateBox}`}
                    >
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${activeColors.accentText}`}
                      >
                        Was bringt das Update
                        {activeItem.release.version
                          ? ` (${activeItem.release.version})`
                          : ""}
                        ?
                      </p>
                      <ReleaseNotesMarkdown
                        body={activeItem.release.releaseNotes}
                        bulletClassName={activeColors.accentText}
                      />
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Features der App
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {activeItem.app.features.map((feature) => (
                          <div
                            key={feature}
                            className="glass-inset flex items-start gap-2.5 rounded-2xl p-3.5"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${activeColors.accentText}`}
                              aria-hidden="true"
                            />
                            <span className="text-sm leading-snug text-[var(--text-secondary)]">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {otherItems.length > 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--inset-border)] pt-4">
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        Auch im Hub:
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {otherItems.map((item) => (
                          <button
                            key={item.app.id}
                            type="button"
                            onClick={() => setSelectedAppId(item.app.id)}
                            className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85 cursor-pointer"
                          >
                            <AppIcon
                              name={item.app.name}
                              iconPath={item.app.iconPath}
                              sizeClass="h-5 w-5"
                            />
                            <span>{item.app.name} →</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          </section>
        ) : null}

        {/* Kompakter 3-Schritte-Installations-Hinweis */}
        <InstallGuide />
      </main>

      <footer className="border-t border-[var(--header-border)] py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          <p>
            © {currentYear} App-Hub · Release-Daten automatisch synchronisiert
            {fetchedAtFormatted ? ` (Stand: ${fetchedAtFormatted})` : ""}
          </p>
        </div>
      </footer>
    </div>
  );
}
