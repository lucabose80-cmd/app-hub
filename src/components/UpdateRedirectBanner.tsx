"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Download, Sparkles, X } from "lucide-react";
import type { AppConfig } from "@/config/apps";
import { ACCENT_CLASSES } from "@/lib/accents";
import { isUpdateIntent } from "@/lib/app-page";
import type { ReleaseData } from "@/lib/github";
import {
  isUpdateAvailable,
  sanitizeCurrentVersion,
  sanitizeVersionCode,
} from "@/lib/version";

interface UpdateRedirectBannerProps {
  app: AppConfig;
  release: ReleaseData;
}

export function UpdateRedirectBanner({
  app,
  release,
}: UpdateRedirectBannerProps) {
  const searchParams = useSearchParams();
  const [isDismissed, setIsDismissed] = useState(false);

  const currentLabelFromQuery = sanitizeCurrentVersion(
    searchParams.get("current"),
  );
  const currentVersionCode = sanitizeVersionCode(
    searchParams.get("currentCode"),
  );

  if (!isUpdateIntent(searchParams) || isDismissed) {
    return null;
  }

  const updateStatus =
    currentLabelFromQuery !== null || currentVersionCode !== null
      ? isUpdateAvailable({
          currentVersion: currentLabelFromQuery,
          currentVersionCode,
          latestVersion: release.version,
          latestVersionCode: release.versionCode,
        })
      : null;

  const accent = ACCENT_CLASSES[app.accent];
  const currentLabel = currentLabelFromQuery
    ? currentLabelFromQuery
    : currentVersionCode
      ? `Build #${currentVersionCode}`
      : null;

  const isUpToDate = updateStatus === false;
  const isUpdateConfirmed = updateStatus === true;

  return (
    <aside
      aria-label={`Update-Hinweis für ${app.name}`}
      className={`glass-card rounded-[26px] border p-5 sm:p-6 ${accent.bannerBox}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          {app.iconPath ? (
            <Image
              src={app.iconPath}
              alt={`${app.name} App-Icon`}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-2xl object-cover shadow-sm"
            />
          ) : null}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {isUpToDate ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Du nutzt bereits die neueste Version</span>
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${accent.accentText}`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {!isUpdateConfirmed
                      ? `Aktuelle APK für ${app.name}`
                      : app.testProgramOnly
                        ? `Testprogramm-Update für ${app.name}`
                        : `APK-Update für ${app.name}`}
                  </span>
                </span>
              )}
              {app.testProgramOnly ? (
                <span className="glass-pill rounded-full px-2 py-0.5 text-[11px] font-semibold">
                  Testprogramm
                </span>
              ) : null}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <span>{app.name}</span>
              {isUpdateConfirmed && currentLabel && release.version ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">
                    {currentLabel}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <span>{release.version}</span>
                </span>
              ) : release.version ? (
                <span className="font-mono text-sm font-medium text-[var(--text-secondary)]">
                  APK {release.version}
                </span>
              ) : null}
              {release.sizeLabel ? (
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  ({release.sizeLabel})
                </span>
              ) : null}
            </div>

            {updateStatus === null ? (
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Ob deine installierte APK schon aktuell ist, lässt sich gerade
                nicht prüfen.
              </p>
            ) : null}

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {app.testProgramOnly
                ? "Testprogramm-Zugang über App-Weiterleitung aktiv – einfach drüberinstallieren, Daten & Login bleiben dank fester Signatur erhalten."
                : "Einfach drüberinstallieren – Daten & Login bleiben dank fester Signatur vollständig erhalten."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:shrink-0">
          <a
            href={release.downloadUrl}
            download={app.assetName}
            className={`hc-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${accent.primaryBtn}`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isUpToDate ? "APK erneut laden" : "Neueste APK direkt laden"}
            </span>
          </a>

          <button
            type="button"
            aria-label="Update-Hinweis ausblenden"
            onClick={() => setIsDismissed(true)}
            className="hc-btn glass-pill inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
