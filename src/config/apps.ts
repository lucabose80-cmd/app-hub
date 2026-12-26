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
  {
    id: "kanji-trainer",
    name: "Kanji-Trainer",
    tagline: "JLPT N5 & N4 Kanji mit Zeichen-Pad & Sync",
    category: "Sprachen & Lernen",
    description:
      "Strukturierter JLPT N5 & N4 Kanji-Trainer mit 160 Kanji, Zeichen-Pad, abwechslungsreichem Quiz-Mix, Offline-Modus und Live-Kanji-Sync zum Bunpou-Trainer.",
    features: [
      "160 JLPT N5 & N4 Kanji mit Bedeutung, On-/Kun-Lesung & Eselsbrücken",
      "Interaktives Zeichen-Pad zum freien Strich-Üben mit optionaler Vorlage",
      "Abwechslungsreiche Trainings- & Quiz-Sessions inkl. Nachschlage-Bibliothek",
      "Live-Kanji-Sync zum Bunpou-Trainer über gemeinsames Firebase-Konto",
      "Romaji → Kana Eingabe & klares Hell-/Dunkel-Design",
      "100 % Offline-Start, automatische OTA-Updates & direkte APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Kanji-Trainer",
    releaseTag: "android-latest",
    assetName: "Kanji-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Kanji-Trainer/releases/download/android-latest/Kanji-Trainer.apk",
    accent: "blue",
    iconPath: "/icons/kanji-trainer.png",
    webUrl: "https://kanji-trainer-fawn.vercel.app",
    minAndroid: "Android 7.0+",
  },
  {
    id: "bunpou-trainer",
    name: "Bunpou-Trainer",
    tagline: "Japanisch-Grammatik für JLPT N5 & N4",
    category: "Sprachen & Lernen",
    description:
      "Abwechslungsreicher Japanisch-Grammatik-Trainer für JLPT N5 & N4 mit 40 Strukturen, 5 Übungstypen, aktivem Schreiben, Romaji-Konverter und Kanji-Sync.",
    features: [
      "40 JLPT N5 & N4 Grammatik-Strukturen mit 160 abwechslungsreichen Aufgaben",
      "5 Übungstypen: Lückentext, Aktiv schreiben, Satz-Puzzle, Fehler-Detektiv & Mini-Dialoge",
      "Live-Kanji-Sync: Gelernte Kanji aus dem Kanji-Trainer erscheinen ohne Furigana",
      "Integrierter Romaji → Hiragana Konverter & umschaltbare Furigana",
      "Grammatik-Bibliothek mit Erklärungen, Beispielsätzen & Tipp-Hilfen",
      "100 % Offline-Start, automatische OTA-Updates & direkte APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Bunpou-Trainer",
    releaseTag: "android-latest",
    assetName: "Bunpou-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Bunpou-Trainer/releases/download/android-latest/Bunpou-Trainer.apk",
    accent: "rose",
    iconPath: "/icons/bunpou-trainer.png",
    webUrl: "https://bunpou-trainer.vercel.app",
    minAndroid: "Android 7.0+",
  },
  {
    id: "italiano-trainer",
    name: "Italiano-Trainer",
    tagline: "Italienisch A1–B2, Kaffeebar & Smalltalk",
    category: "Sprachen & Lernen",
    description:
      "Moderne Italienisch-Lern-App auf Deutsch für A1 → B2 mit „Bei 0 starten“-Lernkarten, Schwerpunkt Kaffeebar-Bestellungen, Smalltalk (Lei/tu), Hör-/Lesetexten, Grammatik, it-IT Sprachausgabe, Offline-Modus und Firebase Cloud-Sync.",
    features: [
      "25 Module (A1 → B2): Bausteine & Satzbau zuerst, 1.032 Vokabeln & 49 Grammatik-Module",
      "„Bei 0 starten“ (Teach-First): Wort-für-Wort-Aufschlüsselung & natives Android it-IT TTS",
      "Bestell- & Hör-Simulator (it-IT TTS langsam/normal) mit eigener Speisekarte",
      "32 Dialoge (Lei/tu), 12 Hör-/Lesetexte (36 Fragen) & 20-Fragen-Stufen-Checks",
      "Tages-Mix mit SRS, Tagesziel, Streak & Aufgabenliste-Sync-Code",
      "100 % Offline-Start, Firebase Cloud-Sync & automatische OTA-/APK-Updates",
    ],
    githubRepo: "lucabose80-cmd/Italiano-Trainer",
    releaseTag: "android-latest",
    assetName: "Italiano-Trainer.apk",
    directDownloadUrl:
      "https://github.com/lucabose80-cmd/Italiano-Trainer/releases/download/android-latest/Italiano-Trainer.apk",
    accent: "amber",
    iconPath: "/icons/italiano-trainer.png",
    webUrl: "https://italiano-trainer-liart.vercel.app",
    minAndroid: "Android 7.0+",
  },
] as const;

const APPS_BY_ID = new Map<string, AppConfig>(
  APPS.map((app) => [app.id.toLowerCase(), app]),
);

export function getAppById(id: string): AppConfig | undefined {
  return APPS_BY_ID.get(id.trim().toLowerCase());
}
