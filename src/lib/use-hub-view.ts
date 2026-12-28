import { useCallback, useSyncExternalStore } from "react";

export type HubView = "grid" | "list" | "spotlight";

const STORAGE_KEY = "hub-view";
const DEFAULT_VIEW: HubView = "grid";

const listeners = new Set<() => void>();
/** Gilt, solange die Seite offen ist, auch wenn der Browser nichts speichern darf. */
let sessionView: HubView | null = null;

function isHubView(value: string | null): value is HubView {
  return value === "grid" || value === "list" || value === "spotlight";
}

function readView(): HubView {
  if (sessionView) return sessionView;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isHubView(stored) ? stored : DEFAULT_VIEW;
  } catch {
    return DEFAULT_VIEW;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Gewählte Ansicht, die beim nächsten Besuch erhalten bleibt. */
export function useHubView(): [HubView, (view: HubView) => void] {
  const view = useSyncExternalStore(subscribe, readView, () => DEFAULT_VIEW);

  const setView = useCallback((next: HubView) => {
    sessionView = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Gesperrter Speicher: Auswahl gilt nur bis zum Neuladen
    }
    listeners.forEach((listener) => listener());
  }, []);

  return [view, setView];
}
