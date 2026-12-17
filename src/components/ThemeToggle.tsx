"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyMetaScheme(value: "light" | "dark" | "light dark") {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", value);
  }
}

export function ThemeToggle() {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue;
      if (next === "dark" || next === "light") {
        applyMetaScheme(next);
      } else {
        applyMetaScheme("light dark");
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function handleToggle() {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }

    const systemScheme = getSystemScheme();
    const currentRendered =
      stored === "dark" || stored === "light" ? stored : systemScheme;
    const target = currentRendered === "dark" ? "light" : "dark";

    if (target !== systemScheme) {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      applyMetaScheme(target);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      applyMetaScheme("light dark");
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Farbschema zwischen Hell und Dunkel wechseln"
      className="hc-btn glass-pill inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] cursor-pointer"
    >
      <span className="theme-opt-light items-center gap-1.5">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Hell</span>
      </span>
      <span className="theme-opt-dark items-center gap-1.5">
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dunkel</span>
      </span>
    </button>
  );
}
