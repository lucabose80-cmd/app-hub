import Image from "next/image";
import {
  AlertTriangle,
  Check,
  Download,
  ExternalLink,
  Globe,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { AppConfig } from "@/config/apps";
import { ACCENT_CLASSES } from "@/lib/accents";
import type { ReleaseData } from "@/lib/github";
import { CopyButton } from "@/components/CopyButton";
import { QrModal } from "@/components/QrModal";
import { ReleaseNotesMarkdown } from "@/components/ReleaseNotesMarkdown";

interface AppCardProps {
  app: AppConfig;
  release: ReleaseData;
  qrDataUri: string;
}

export function AppCard({ app, release, qrDataUri }: AppCardProps) {
  const accent = ACCENT_CLASSES[app.accent];

  return (
    <article
      id={app.id}
      className="hc-surface flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111318] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] transition-colors hover:border-white/[0.14]"
    >
      <div>
        {/* Kopfzeile mit Icon, Titel & Plattform-Badge */}
        <div className="flex items-start gap-4">
          {app.iconPath ? (
            <Image
              src={app.iconPath}
              alt={`${app.name} App-Icon`}
              width={64}
              height={64}
              className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-2xl object-cover bg-[#161920] ring-1 ring-white/10"
            />
          ) : (
            <div
              className={`flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl ring-1 ${accent.iconWell}`}
              aria-hidden="true"
            >
              <Smartphone className={`h-7 w-7 ${accent.accentText}`} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-zinc-200">
                Android APK
              </span>
              {app.minAndroid ? (
                <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 text-xs text-zinc-400">
                  {app.minAndroid}
                </span>
              ) : null}
              <span className="text-xs text-zinc-400">{app.category}</span>
            </div>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
              {app.name}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">{app.tagline}</p>
          </div>
        </div>

        {/* Fallback-Hinweis falls GitHub-API gedrosselt/nicht erreichbar */}
        {release.isFallback ? (
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Direkt-Link (Offline-Fallback)</span>
          </div>
        ) : null}

        {/* Beschreibung */}
        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
          {app.description}
        </p>

        {/* Feature-Auflistung */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Features &amp; Highlights
          </p>
          <ul className="mt-3 space-y-2">
            {app.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-zinc-200"
              >
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${accent.checkIcon}`}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Live-Metadaten aus GitHub Releases */}
        <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-white/[0.07] py-4">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              Version
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-zinc-100">
              {release.version ?? "Aktuell"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              Aktualisiert
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-zinc-100">
              {release.updatedAtFormatted ?? "GitHub Release"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              Dateigröße
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-zinc-100">
              {release.sizeLabel ?? "Direkt-APK"}
            </dd>
          </div>
        </dl>
      </div>

      {/* Download-Aktionen & aufklappbare Release-Notes */}
      <div className="mt-6">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={release.downloadUrl}
            download={app.assetName}
            className={`hc-btn inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-w-[210px] ${accent.primaryBtn}`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>APK herunterladen</span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <QrModal
              appName={app.name}
              assetName={app.assetName}
              downloadUrl={release.downloadUrl}
              qrDataUri={qrDataUri}
              version={release.version}
            />

            {app.webUrl ? (
              <a
                href={app.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hc-btn inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.09] hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
              >
                <Globe className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>Web-App</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-zinc-500"
                  aria-hidden="true"
                />
              </a>
            ) : null}

            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub Release für ${app.name} öffnen`}
              className="hc-btn inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-transparent px-3 py-2.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Aufklappbare Release-Notes & SHA-256 */}
        <details className="disclosure mt-5 rounded-2xl border border-white/[0.07] bg-[#161920]/55">
          <summary className="disclosure-summary px-4 py-3 text-sm font-medium text-zinc-200 select-none hover:text-white">
            <span>Release-Notes &amp; Prüfsumme</span>
          </summary>

          <div className="space-y-4 border-t border-white/[0.06] px-4 py-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
              <span>Tag: {app.releaseTag}</span>
              {release.versionCode ? (
                <span>· Build #{release.versionCode}</span>
              ) : null}
              <span>· Datei: {app.assetName}</span>
            </div>

            <ReleaseNotesMarkdown body={release.releaseNotes} />

            {release.sha256 ? (
              <div className="rounded-xl border border-white/[0.07] bg-[#0c0e13] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-zinc-400"
                      aria-hidden="true"
                    />
                    <span>SHA-256 Prüfsumme</span>
                  </span>
                  <CopyButton
                    value={release.sha256}
                    label="Kopieren"
                    copiedLabel="Kopiert"
                  />
                </div>
                <p className="mt-2 break-all font-mono text-xs leading-relaxed text-zinc-400 select-all">
                  {release.sha256}
                </p>
              </div>
            ) : null}
          </div>
        </details>
      </div>
    </article>
  );
}
