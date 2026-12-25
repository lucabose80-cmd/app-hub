export type AppAccent = "emerald" | "blue" | "amber" | "rose" | "cyan";

export interface AppConfig {
  /** Eindeutiger URL-/API-Slug, z. B. "anipulse" */
  id: string;
  /** Anzeigename der App */
  name: string;
  /** Kurze Unterzeile unter dem Titel */
  tagline: string;
  /** Kategorie-Bezeichnung für die App-Karte */
  category: string;
  /** Ausführliche Kurzbeschreibung auf Deutsch */
  description: string;
  /** Kompakte Feature-Auflistung auf Deutsch */
  features: string[];
  /** GitHub-Repository im Format "owner/repo" */
  githubRepo: string;
  /** Release-Tag auf GitHub (z. B. "android-latest") */
  releaseTag: string;
  /** Erwarteter Dateiname des APK-Assets */
  assetName: string;
  /** Direkter APK-Download-Link als garantierter Fallback */
  directDownloadUrl: string;
  /** Vordefiniertes Akzent-Preset aus src/lib/accents.ts */
  accent: AppAccent;
  /** Pfad zum App-Icon unter public/ (optional; Fallback-Initial-Icon wenn leer) */
  iconPath?: string;
  /** Optionaler Link zur Web-Version der App (auf Wunsch entfernen oder anpassen) */
  webUrl?: string;
  /** Optionale Mindest-Android-Version */
  minAndroid?: string;
  /** Wenn true, erscheint die App öffentlich ausgegraut ohne APK-Download; nur Weiterleitungen aus der APK (?update=1) schalten den Download im Testprogramm frei. */
  testProgramOnly?: boolean;
}

/**
 * Zentrale App-Konfiguration.
 * Um eine neue Android-App hinzuzufügen, einfach hier einen weiteren Eintrag ergänzen.
 */
export const APPS: readonly AppConfig[] = [
  {
    id: "anipulse",
    name: "AniPulse",
    tagline: "Anime-, Manga- & Manhwa-Tracker",
    category: "Entertainment & Tracking",
    description:
      "Dein zentraler Anime-, Manga- & Manhwa-Tracker mit Release-Kalender, automatischer Break-/Hiatus-Erkennung, Community-Reviews, Offline-Modus und 4 nativen Android-Widgets.",
    features: [
      "Anime-, Manga- & Manhwa-Bibliothek mit Fortschritts-Tracking",
      "Persönlicher Release-Kalender & automatische Break-/Hiatus-Erkennung",
      "Community-Reviews, Feed & detaillierte Bewertungen",
      "Offline-Modus & Release-Benachrichtigungen mit gecachten Covern",
      "4 native Android Homescreen-Widgets (Releases, Reviews, Catchup & Cockpit)",
      "Automatische OTA-Updates & direkte APK-Updates mit fester Signatur",
    ],
    githubRepo: "lucabose80-cmd/AniTracker",
    releaseTag: "android-latest",
    assetName: "AniPulse.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/AniTracker/releases/download/android-latest/AniPulse.apk",
    accent: "emerald",
    iconPath: "/icons/anipulse.png",
    // Optional: Web-Version (kann bei Bedarf angepasst oder entfernt werden)
    webUrl: "https://anitracker-delta.vercel.app",
    minAndroid: "Android 7.0+",
  },
  {
    id: "aufgabenliste",
    name: "Aufgabenliste",
    tagline: "Aufgaben, Einkaufsliste & Lesetracker",
    category: "Produktivität & Lesen",
    description:
      "Persönliche Aufgaben-, Einkaufs- und Lesetracker-App im Editorial-Paper-Design mit 6 Android Homescreen-Widgets, Vollbild-Wecker-Modus, „Im Laden“-Einkaufsmodus und automatischen OTA-Updates.",
    features: [
      "Aufgaben, Unteraufgaben & optionaler Vollbild-Wecker-Modus (+10 Min Schlummern)",
      "„Im Laden“-Einkaufsmodus mit Stepper, Wake-Lock & Smart-Mengeneingabe",
      "Buch- & Lesetracker mit Katalog-Regal, Verleih-Tracking & Freigabe-Link",
      "6 Android Homescreen-Widgets inkl. Fokus-Widget (1-Tap-Abhaken) & Lese-Timer",
      "Lockscreen- & Statusleisten-Live-Timer ohne Musik-Unterbrechung",
      "100 % Offline-Start, automatische OTA-Updates & direkte APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Aufgabenliste",
    releaseTag: "android-latest",
    assetName: "Aufgabenliste.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Aufgabenliste/releases/download/android-latest/Aufgabenliste.apk",
    accent: "amber",
    iconPath: "/icons/aufgabenliste.png",
    // Optional: Web-Version (kann bei Bedarf angepasst oder entfernt werden)
    webUrl: "https://aufgabenliste-beta.vercel.app",
    minAndroid: "Android 7.0+",
  },
] as const;

const APPS_BY_ID = new Map<string, AppConfig>(
  APPS.map((app) => [app.id.toLowerCase(), app]),
);

export function getAppById(id: string): AppConfig | undefined {
  return APPS_BY_ID.get(id.trim().toLowerCase());
}
