import type { AppAccent } from "@/config/apps";

export interface AccentClasses {
  primaryBtn: string;
  iconWell: string;
  checkIcon: string;
  accentText: string;
  bannerRing: string;
}

export const ACCENT_CLASSES: Record<AppAccent, AccentClasses> = {
  emerald: {
    primaryBtn:
      "bg-emerald-500 text-emerald-950 hover:bg-emerald-400 focus-visible:outline-emerald-300",
    iconWell: "bg-emerald-500/12 ring-emerald-500/25",
    checkIcon: "text-emerald-400",
    accentText: "text-emerald-400",
    bannerRing: "border-emerald-500/30 bg-emerald-500/[0.07]",
  },
  blue: {
    primaryBtn:
      "bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-400",
    iconWell: "bg-blue-500/12 ring-blue-500/25",
    checkIcon: "text-blue-400",
    accentText: "text-blue-400",
    bannerRing: "border-blue-500/30 bg-blue-500/[0.07]",
  },
  amber: {
    primaryBtn:
      "bg-amber-400 text-amber-950 hover:bg-amber-300 focus-visible:outline-amber-300",
    iconWell: "bg-amber-400/12 ring-amber-400/25",
    checkIcon: "text-amber-400",
    accentText: "text-amber-400",
    bannerRing: "border-amber-400/30 bg-amber-400/[0.07]",
  },
  rose: {
    primaryBtn:
      "bg-rose-600 text-white hover:bg-rose-700 focus-visible:outline-rose-400",
    iconWell: "bg-rose-500/12 ring-rose-500/25",
    checkIcon: "text-rose-400",
    accentText: "text-rose-400",
    bannerRing: "border-rose-500/30 bg-rose-500/[0.07]",
  },
  cyan: {
    primaryBtn:
      "bg-cyan-400 text-cyan-950 hover:bg-cyan-300 focus-visible:outline-cyan-300",
    iconWell: "bg-cyan-400/12 ring-cyan-400/25",
    checkIcon: "text-cyan-400",
    accentText: "text-cyan-400",
    bannerRing: "border-cyan-400/30 bg-cyan-400/[0.07]",
  },
};
