"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Download, Sparkles, X } from "lucide-react";
import type { AppAccent } from "@/config/apps";
import { ACCENT_CLASSES } from "@/lib/accents";
import { isUpdateAvailable, normalizeVersionLabel } from "@/lib/version";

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
  const currentParam = searchParams.get("current")?.trim() ?? null;
  const currentCodeRaw = searchParams.get("currentCode")?.trim() ?? null;

  const isUpdateIntent =
    updateParam === "1" || updateParam === "true" || Boolean(fromParam);

  const targetApp = appParam
    ? apps.find((item) => item.id.toLowerCase() === appParam)
    : undefined;

  const queryKey = `${appParam}|${updateParam}|${fromParam}|${currentParam ?? ""}|${currentCodeRaw ?? ""}`;

  if (!targetApp || !isUpdateIntent || dismissedKey === queryKey) {
    return null;
  }

  const parsedCode = currentCodeRaw
    ? Number.parseInt(currentCodeRaw, 10)
    : null;
  const currentVersionCode =
    parsedCode !== null && Number.isSafeInteger(parsedCode) && parsedCode > 0
      ? parsedCode
      : null;

  const updateStatus =
    currentParam !== null || currentVersionCode !== null
      ? isUpdateAvailable({
          currentVersion: currentParam,
          currentVersionCode,
          latestVersion: targetApp.version,
          latestVersionCode: targetApp.versionCode,
        })
      : null;

  const accent = ACCENT_CLASSES[targetApp.accent];
  const currentLabel = currentParam
    ? normalizeVersionLabel(currentParam)
    : currentVersionCode
      ? `Build #${currentVersionCode}`
      : null;

  const isUpToDate = updateStatus === false;

  return (
    <aside
      aria-label={`Update-Hinweis für ${targetApp.name}`}
      className={`mb-8 rounded-3xl border p-5 sm:p-6 ${accent.bannerRing}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          {targetApp.iconPath ? (
            <Image
              src={targetApp.iconPath}
              alt={`${targetApp.name} App-Icon`}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-2xl object-cover ring-1 ring-white/15"
            />
          ) : null}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {isUpToDate ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Du nutzt bereits die neueste Version</span>
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${accent.accentText}`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>APK-Update für {targetApp.name}</span>
                </span>
              )}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-base font-semibold text-zinc-50">
              <span>{targetApp.name}</span>
              {currentLabel && targetApp.version ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-zinc-200">
                  <span className="text-zinc-400">{currentLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  <span>{targetApp.version}</span>
                </span>
              ) : targetApp.version ? (
                <span className="font-mono text-sm font-medium text-zinc-200">
                  {targetApp.version}
                </span>
              ) : null}
              {targetApp.sizeLabel ? (
                <span className="font-mono text-xs text-zinc-400">
                  ({targetApp.sizeLabel})
                </span>
              ) : null}
            </div>

            <p className="mt-1 text-sm text-zinc-300">
              Einfach drüberinstallieren – Daten &amp; Login bleiben dank fester
              Signatur vollständig erhalten.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:shrink-0">
          <a
            href={targetApp.downloadUrl}
            download={targetApp.assetName}
            className={`hc-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${accent.primaryBtn}`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isUpToDate
                ? "APK erneut laden"
                : "Neueste APK direkt laden"}
            </span>
          </a>

          <button
            type="button"
            aria-label="Update-Hinweis ausblenden"
            onClick={() => setDismissedKey(queryKey)}
            className="hc-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
