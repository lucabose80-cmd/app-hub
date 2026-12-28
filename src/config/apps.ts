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
  /** Wenn true, ist der Release-Text auf GitHub ein fester Baustein ohne echte Neuerungen und wird im Hub nicht angezeigt. */
  hasGenericReleaseNotes?: boolean;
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
    hasGenericReleaseNotes: true,
    minAndroid: "Android 7.0+",
  },
  {
    id: "kanji-trainer",
    name: "Kanji-Trainer",
    tagline: "JLPT N5 & N4 Kanji, Lesen, Zeichen-Pad & Cloud-Sync",
    category: "Sprachen & Lernen",
    description:
      "Strukturierter JLPT N5 & N4 Kanji-Trainer mit Zeichen-Pad, 12 Mini-Lesetexten inkl. Verständnisprüfung & Bewertung, 5er-Sprint, 7-Tage-Rückblick, nativer Sprachausgabe und automatischem Cloud-Sync.",
    features: [
      "729 Kanji (N5, N4 & Stufe Zusatz) mit Bedeutung, On-/Kun-Lesung, Eselsbrücken & N5/N4-Test",
      "12 Mini-Lesetexte + Endlos-Generator mit Verständnisabfrage & Live-Furigana",
      "Interaktives Zeichen-Pad zum freien Strich-Üben mit optionaler Vorlage",
      "5er-Sprint, Schwächen üben, Fällig-Anzeige & 7-Tage-Rückblick",
      "Vollständiger Cloud-Fortschritts-Sync & Live-Kanji-Sync zum Bunpou-Trainer",
      "Native Android-Sprachausgabe (ja-JP), gemeinsamer Tageswechsel & OTA-/APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Kanji-Trainer",
    releaseTag: "android-latest",
    assetName: "Kanji-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Kanji-Trainer/releases/download/android-latest/Kanji-Trainer.apk",
    accent: "blue",
    iconPath: "/icons/kanji-trainer.png",
    webUrl: "https://kanji-trainer-fawn.vercel.app",
    hasGenericReleaseNotes: true,
    minAndroid: "Android 7.0+",
  },
  {
    id: "bunpou-trainer",
    name: "Bunpou-Trainer",
    tagline: "Japanisch-Grammatik, Hören, Lesen & Konjugation",
    category: "Sprachen & Lernen",
    description:
      "Abwechslungsreicher Japanisch-Trainer für JLPT N5 & N4 (119 Strukturen, 476 Aufgaben) mit Hörverstehen & Lesetext-Generatoren, Konjugations-Trainer, Katakana-Alltagswörtern, nativer TTS und Cloud-Sync.",
    features: [
      "119 JLPT N5 & N4 Grammatik-Strukturen mit 476 Aufgaben in 5 Übungstypen & JLPT-Prüfungsbereich",
      "16 JLPT-Hör-Aufgaben + Endlos-Generator (ohne Text, erst anhören)",
      "12 Mini-Lesetexte + Endlos-Generator mit Verständnisabfrage & Live-Kanji-Sync",
      "Eigener Verb- & Adjektiv-Konjugations-Trainer (ます, て, ない, た, Potential, ば)",
      "5er-Sprint, Schwächen üben, Endlos-Sätze & 7-Tage-Rückblick",
      "100 % Offline-Start, Cloud-Fortschritts-Sync, Katakana-Wortschatz & OTA-/APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Bunpou-Trainer",
    releaseTag: "android-latest",
    assetName: "Bunpou-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Bunpou-Trainer/releases/download/android-latest/Bunpou-Trainer.apk",
    accent: "rose",
    iconPath: "/icons/bunpou-trainer.png",
    webUrl: "https://bunpou-trainer.vercel.app",
    hasGenericReleaseNotes: true,
    minAndroid: "Android 7.0+",
  },
  {
    id: "italiano-trainer",
    name: "Italiano-Trainer",
    tagline: "Italienisch A1–B2: Hören, Lesen, Schreiben & Kaffeebar",
    category: "Sprachen & Lernen",
    description:
      "Moderne Italienisch-Lern-App auf Deutsch (31 Module A1 → B2) mit Bausteinen & Satzbau, Endlos-Generatoren für Hören, Lesen & Schreiben, Vokabel-Manager, Kaffeebar-Simulator und Cloud-Sync.",
    features: [
      "31 Module (A1 → B2): 2.240+ Vokabeln, 80 Grammatik-Karten & Prüfungssimulation A1–B1",
      "40 Hör-Aufgaben (ohne Text) & 25 Schreibaufgaben jeweils inkl. Endlos-Generator",
      "27 Lesetexte + Endlos-Generator mit Verständnisabfrage & Bewertung",
      "Bestell- & Hör-Simulator (it-IT TTS langsam/normal) mit eigener Speisekarte",
      "Vokabel-Manager mit Suche, Filter, 1-Tap „Kann ich“, 5er-Sprint & 7-Tage-Rückblick",
      "100 % Offline-Start, Cloud-Fortschritts-Sync, gemeinsamer Tageswechsel & OTA-/APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Italiano-Trainer",
    releaseTag: "android-latest",
    assetName: "Italiano-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Italiano-Trainer/releases/download/android-latest/Italiano-Trainer.apk",
    accent: "cyan",
    iconPath: "/icons/italiano-trainer.png",
    webUrl: "https://italiano-trainer-liart.vercel.app",
    hasGenericReleaseNotes: true,
    minAndroid: "Android 7.0+",
  },
] as const;

const APPS_BY_ID = new Map<string, AppConfig>(
  APPS.map((app) => [app.id.toLowerCase(), app]),
);

export function getAppById(id: string): AppConfig | undefined {
  return APPS_BY_ID.get(id.trim().toLowerCase());
}
