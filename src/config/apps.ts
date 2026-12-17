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
      "Dein zentraler Anime- & Manga-Tracker mit persönlichem Release-Kalender, Community-Reviews, Offline-Modus, Push-Benachrichtigungen und nativen Android-Widgets.",
    features: [
      "Anime-, Manga- & Manhwa-Bibliothek mit Fortschritts-Tracking",
      "Persönlicher Release-Kalender für neue Episoden & Kapitel",
      "Community-Reviews, Feed & detaillierte Bewertungen",
      "100 % Offline-Modus für Bibliothek & Watchlists",
      "Push-Benachrichtigungen bei neuen Releases",
      "Android Homescreen-Widgets & feste Signatur für Updates",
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
    minAndroid: "Android 8.0+",
  },
  {
    id: "aufgabenliste",
    name: "Aufgabenliste",
    tagline: "Aufgaben, Gewohnheiten & Lesetracker",
    category: "Produktivität & Lesen",
    description:
      "Persönliche Aufgaben-, To-do- und Lesetracker-App für Android mit Homescreen-Widgets, Live-Lesetimer auf dem Sperrbildschirm und automatischen OTA-Updates.",
    features: [
      "Aufgaben, Kategorien & Einkaufsliste übersichtlich organisiert",
      "Integrierter Buch- & Lesetracker mit Statistiken & Serien-Kalender",
      "Lese-Timer Homescreen-Widget (Buch wechseln, Start/Pause & Speichern)",
      "Lockscreen- & Statusleisten-Live-Timer ohne Musik-Unterbrechung",
      "Kompaktes Aufgaben-Widget für offene To-dos auf einen Blick",
      "100 % Offline-Start & automatische OTA-Updates über Vercel",
    ],
    githubRepo: "lucabose80-cmd/Aufgabenliste",
    releaseTag: "android-latest",
    assetName: "Aufgabenliste.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Aufgabenliste/releases/download/android-latest/Aufgabenliste.apk",
    accent: "blue",
    iconPath: "/icons/aufgabenliste.png",
    // Optional: Web-Version (kann bei Bedarf angepasst oder entfernt werden)
    webUrl: "https://aufgabenliste-beta.vercel.app",
    minAndroid: "Android 8.0+",
  },
  {
    id: "nova-vanguard",
    name: "Nova Vanguard",
    tagline: "Sci-Fi Space Idle, Flotten & Galaxiekrieg",
    category: "Spiele & Strategie",
    description:
      "Taktisches Sci-Fi Space-Idle-Spiel mit Crew-Synergien, Fahrzeug-Armeen, Planeten-Basis, Raumschlachten, Galaxiekrieg gegen echte Rivalen und Homescreen-Widgets.",
    features: [
      "12 Unterklassen, 9 Fraktionen & Fahrzeug-Armeen im Kampf",
      "Planeten-Basis, Forschung, Relikte & saisonale Invasionen",
      "Raumschiff, Station, Kreuzer-Flotten & Galaxiekrieg",
      "Android Homescreen-Widgets für Lauf- & Kriegsstatus",
      "100 % Offline-Fortschritt, Cloud-Sync & Push-Alarme",
      "Automatische OTA-Updates & direkte APK-Updates über App-Hub",
    ],
    githubRepo: "lucabose80-cmd/nova-vanguard",
    releaseTag: "android-latest",
    assetName: "NovaVanguard.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/nova-vanguard/releases/download/android-latest/NovaVanguard.apk",
    accent: "cyan",
    iconPath: "/icons/nova-vanguard.png",
    webUrl: "https://nova-vanguard-alpha.vercel.app",
    minAndroid: "Android 7.0+",
    testProgramOnly: true,
  },
] as const;

const APPS_BY_ID = new Map<string, AppConfig>(
  APPS.map((app) => [app.id.toLowerCase(), app]),
);

export function getAppById(id: string): AppConfig | undefined {
  return APPS_BY_ID.get(id.trim().toLowerCase());
}
