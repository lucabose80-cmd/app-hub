import type { AppAccent } from "@/config/apps";

export interface AccentClasses {
  primaryBtn: string;
  accentText: string;
  updateBox: string;
  activeTileRing: string;
  bannerBox: string;
}

export const ACCENT_CLASSES: Record<AppAccent, AccentClasses> = {
  emerald: {
    primaryBtn:
      "bg-[var(--btn-emerald-bg)] text-[var(--btn-emerald-fg)] hover:bg-[var(--btn-emerald-hover)] focus-visible:outline-[var(--accent-emerald)]",
    accentText: "text-[var(--accent-emerald)]",
    updateBox:
      "bg-[var(--box-emerald-bg)] border-[var(--box-emerald-border)]",
    activeTileRing:
      "ring-2 ring-[var(--accent-emerald)] border-[var(--box-emerald-border)]",
    bannerBox:
      "bg-[var(--box-emerald-bg)] border-[var(--box-emerald-border)]",
  },
  blue: {
    primaryBtn:
      "bg-[var(--btn-blue-bg)] text-[var(--btn-blue-fg)] hover:bg-[var(--btn-blue-hover)] focus-visible:outline-[var(--accent-blue)]",
    accentText: "text-[var(--accent-blue)]",
    updateBox: "bg-[var(--box-blue-bg)] border-[var(--box-blue-border)]",
    activeTileRing:
      "ring-2 ring-[var(--accent-blue)] border-[var(--box-blue-border)]",
    bannerBox: "bg-[var(--box-blue-bg)] border-[var(--box-blue-border)]",
  },
  amber: {
    primaryBtn:
      "bg-[var(--btn-amber-bg)] text-[var(--btn-amber-fg)] hover:bg-[var(--btn-amber-hover)] focus-visible:outline-[var(--accent-amber)]",
    accentText: "text-[var(--accent-amber)]",
    updateBox: "bg-[var(--box-amber-bg)] border-[var(--box-amber-border)]",
    activeTileRing:
      "ring-2 ring-[var(--accent-amber)] border-[var(--box-amber-border)]",
    bannerBox: "bg-[var(--box-amber-bg)] border-[var(--box-amber-border)]",
  },
  rose: {
    primaryBtn:
      "bg-[var(--btn-rose-bg)] text-[var(--btn-rose-fg)] hover:bg-[var(--btn-rose-hover)] focus-visible:outline-[var(--accent-rose)]",
    accentText: "text-[var(--accent-rose)]",
    updateBox: "bg-[var(--box-rose-bg)] border-[var(--box-rose-border)]",
    activeTileRing:
      "ring-2 ring-[var(--accent-rose)] border-[var(--box-rose-border)]",
    bannerBox: "bg-[var(--box-rose-bg)] border-[var(--box-rose-border)]",
  },
  cyan: {
    primaryBtn:
      "bg-[var(--btn-cyan-bg)] text-[var(--btn-cyan-fg)] hover:bg-[var(--btn-cyan-hover)] focus-visible:outline-[var(--accent-cyan)]",
    accentText: "text-[var(--accent-cyan)]",
    updateBox: "bg-[var(--box-cyan-bg)] border-[var(--box-cyan-border)]",
    activeTileRing:
      "ring-2 ring-[var(--accent-cyan)] border-[var(--box-cyan-border)]",
    bannerBox: "bg-[var(--box-cyan-bg)] border-[var(--box-cyan-border)]",
  },
};
