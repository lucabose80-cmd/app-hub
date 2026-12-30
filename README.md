# App-Hub — Zentrale Android-APK-Download-Seite

Eigenständige, für Vercel optimierte Next.js-App-Router-Plattform für direkte, fest signierte Android-APK-Downloads im **Spotlight × Spatial Glass**-Design — inklusive **Raster-Ansicht** (auch mobil als echtes 2-Spalten-Raster), **Listen-Ansicht**, **Spotlight-Modus**, **Hell/Dunkel-Umschalter** und vorbereiteter API-/Deep-Link-Anbindung für zukünftige In-App-Update-Hinweise.

## Features

- **Direkte GitHub-Release-Integration (`'use cache'`, 5 Minuten Revalidierung):** Liest Version, Build-Datum (`Europe/Berlin`), Dateigröße in MB und Update-Highlights direkt über die GitHub Releases API.
- **Ausfallsicherer Fallback:** Falls die GitHub-API gedrosselt oder nicht erreichbar ist, rendert die Seite sauber weiter und verlinkt direkt die hinterlegte `.apk`-URL.
- **Puristisches Spatial Glass UI:** Fokus auf App-Icon, direkten APK-Download-Button, Web-App-Adresse für iOS & Browser, *„Was bringt das Update?“* und die Feature-Liste — umschaltbar zwischen **Raster**, **Liste** und **Spotlight** sowie **Hell / Dunkel** (systembasiert mit persistentem Override).
- **Testprogramm-Sperre (`testProgramOnly`):** Unfertige Apps werden öffentlich ausgegraut und nicht zum Download angeboten; erst eine Update-Weiterleitung direkt aus der installierten APK (`/update/<id>?...`) schaltet den Download frei.
- **Zentrale App-Registry (`src/config/apps.ts`):** Neue Apps lassen sich mit einem einzigen Konfigurationsobjekt ergänzen.
- **Zukunftssicheres In-App-Update-System:** JSON-Endpunkte (`/api/apps`, `/api/apps/[id]`) und Deep-Link-Weiterleitung (`/update/[id]`) ermöglichen deinen Android-Apps, neue APK-Releases zu erkennen und Nutzer direkt auf das Update-Banner weiterzuleiten.

---

## Neue App hinzufügen

Bearbeite [`src/config/apps.ts`](src/config/apps.ts) und füge im Array `APPS` einen neuen Eintrag hinzu:

```ts
{
  id: "meine-app",
  name: "Meine App",
  tagline: "Kurze Unterzeile",
  category: "Produktivität",
  description: "Beschreibung der App auf Deutsch.",
  features: [
    "Erstes Highlight",
    "Zweites Highlight",
  ],
  githubRepo: "lucabose80-cmd/MeineApp",
  releaseTag: "android-latest",
  assetName: "MeineApp.apk",
  directDownloadUrl:
    "https://github.com/lucabose80-cmd/MeineApp/releases/download/android-latest/MeineApp.apk",
  accent: "emerald", // "emerald" | "blue" | "amber" | "rose" | "cyan"
  iconPath: "/icons/meine-app.png", // optionales Icon unter public/icons/
  webUrl: "https://meine-app.vercel.app", // Web-App-Adresse für iOS & Browser
  minAndroid: "Android 8.0+", // optional
  testProgramOnly: false, // optional: true = öffentlich ausgegraut, nur via APK-Update-Weiterleitung freigeschaltet
}
```

---

## In-App APK-Update-Anbindung (für zukünftige App-Updates)

### 1. Update-Check in der App per JSON-API

```http
GET https://<deine-app-hub-domain>/api/apps/anipulse?current=2.0.12&currentCode=12
```

### 2. Nutzer aus der App auf die Website weiterleiten

Wenn `updateCheck.updateAvailable === true` ist, kannst du den Nutzer einfach im Browser auf den Deep-Link leiten:

```text
https://<deine-app-hub-domain>/update/anipulse?current=2.0.12&currentCode=12
```

Die Route `/update/[id]` leitet automatisch weiter auf `/app/anipulse?update=1&current=2.0.12&currentCode=12`. Dort steht **nur diese eine App**: oben das **Update-Banner mit Versionsvergleich (`v2.0.12 → v2.0.16`) und direktem Download-Button**, darunter ihre Details. Alle Apps zusammen zeigt nur die Startseite `/`. Ältere Adressen der Form `/?app=anipulse&update=1` landen ebenfalls in der Einzelansicht.

### 3. Nutzer der Web-Version auf die APK hinweisen

```text
https://<deine-app-hub-domain>/update/anipulse?from=web
```

Mit `from=web` erscheint dieselbe Einzelansicht ohne Update-Banner, weil noch keine APK installiert ist.

---

## Lokale Entwicklung & Build

```bash
pnpm install
pnpm run dev
```

Produktions-Check:

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm run build
```

## Umgebungsvariablen (optional)

Siehe [`.env.example`](.env.example):

- `GITHUB_TOKEN`: Optionales GitHub-Token, um das API-Rate-Limit für Releases von 60/h auf 5.000/h zu erhöhen.
- `NEXT_PUBLIC_SITE_URL`: Optionale kanonische URL deiner App-Hub-Deployment-Domain.
