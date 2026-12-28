"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Download, Sparkles, X } from "lucide-react";
import type { AppAccent } from "@/config/apps";
import { ACCENT_CLASSES } from "@/lib/accents";
import {
  isUpdateAvailable,
  sanitizeCurrentVersion,
  sanitizeVersionCode,
} from "@/lib/version";

export interface BannerAppSummary {
  id: string;
  name: string;
  iconPath?: string;
  accent: AppAccent;
  version: string | null;
  versionCode: number | null;
  sizeLabel: string | null;
  downloadUrl: string;
  assetName: string;
  testProgramOnly?: boolean;
}

interface UpdateRedirectBannerProps {
  apps: BannerAppSummary[];
}

export function UpdateRedirectBanner({ apps }: UpdateRedirectBannerProps) {
  const searchParams = useSearchParams();
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  const appParam = searchParams.get("app")?.trim().toLowerCase() ?? "";
  const updateParam = searchParams.get("update")?.trim().toLowerCase() ?? "";
  const fromParam = searchParams.get("from")?.trim() ?? "";
  const currentLabelFromQuery = sanitizeCurrentVersion(
    searchParams.get("current"),
  );
  const currentVersionCode = sanitizeVersionCode(
    searchParams.get("currentCode"),
  );

  const isUpdateIntent =
    updateParam === "1" || updateParam === "true" || Boolean(fromParam);

  const targetApp = appParam
    ? apps.find((item) => item.id.toLowerCase() === appParam)
    : undefined;

  const queryKey = `${appParam}|${updateParam}|${fromParam}|${currentLabelFromQuery ?? ""}|${currentVersionCode ?? ""}`;

  if (!targetApp || !isUpdateIntent || dismissedKey === queryKey) {
    return null;
  }

  const updateStatus =
    currentLabelFromQuery !== null || currentVersionCode !== null
      ? isUpdateAvailable({
          currentVersion: currentLabelFromQuery,
          currentVersionCode,
          latestVersion: targetApp.version,
          latestVersionCode: targetApp.versionCode,
        })
      : null;

  const accent = ACCENT_CLASSES[targetApp.accent];
  const currentLabel = currentLabelFromQuery
    ? currentLabelFromQuery
    : currentVersionCode
      ? `Build #${currentVersionCode}`
      : null;

  const isUpToDate = updateStatus === false;
  const isUpdateConfirmed = updateStatus === true;

  return (
    <aside
      aria-label={`Update-Hinweis für ${targetApp.name}`}
      className={`glass-card rounded-[26px] border p-5 sm:p-6 ${accent.bannerBox}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          {targetApp.iconPath ? (
            <Image
              src={targetApp.iconPath}
              alt={`${targetApp.name} App-Icon`}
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
                      ? `Aktuelle APK für ${targetApp.name}`
                      : targetApp.testProgramOnly
                        ? `Testprogramm-Update für ${targetApp.name}`
                        : `APK-Update für ${targetApp.name}`}
                  </span>
                </span>
              )}
              {targetApp.testProgramOnly ? (
                <span className="glass-pill rounded-full px-2 py-0.5 text-[11px] font-semibold">
                  Testprogramm
                </span>
              ) : null}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <span>{targetApp.name}</span>
              {isUpdateConfirmed && currentLabel && targetApp.version ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">
                    {currentLabel}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <span>{targetApp.version}</span>
                </span>
              ) : targetApp.version ? (
                <span className="font-mono text-sm font-medium text-[var(--text-secondary)]">
                  APK {targetApp.version}
                </span>
              ) : null}
              {targetApp.sizeLabel ? (
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  ({targetApp.sizeLabel})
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
              {targetApp.testProgramOnly
                ? "Testprogramm-Zugang über App-Weiterleitung aktiv – einfach drüberinstallieren, Daten & Login bleiben dank fester Signatur erhalten."
                : "Einfach drüberinstallieren – Daten & Login bleiben dank fester Signatur vollständig erhalten."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:shrink-0">
          <a
            href={targetApp.downloadUrl}
            download={targetApp.assetName}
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
            onClick={() => setDismissedKey(queryKey)}
            className="hc-btn glass-pill inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
