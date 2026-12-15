# App-Hub — Zentrale Android-APK-Download-Seite

Eigenständige, für Vercel optimierte Next.js-App-Router-Plattform für direkte, fest signierte Android-APK-Downloads aus GitHub Releases — inklusive QR-Code-Modal für Desktop-Besucher, Release-Notes, SHA-256-Prüfsumme und vorbereiteter API-/Deep-Link-Anbindung für zukünftige In-App-Update-Hinweise.

## Features

- **Direkte GitHub-Release-Integration (`'use cache'`, 5 Minuten Revalidierung):** Liest Version, Build-Datum (`Europe/Berlin`), Dateigröße in MB, Release-Notes und optional die SHA-256-Prüfsumme direkt von der GitHub Releases API.
- **Ausfallsicherer Fallback:** Falls die GitHub-API gedrosselt oder nicht erreichbar ist, rendert die Seite sauber weiter und bietet direkt den hinterlegten `.apk`-Download-Link an.
- **Zentrale App-Registry (`src/config/apps.ts`):** Neue Apps lassen sich mit einem einzigen Konfigurationsobjekt ergänzen.
- **Desktop-freundliches QR-Code-Modal:** Server-seitig gerenderte SVG-QR-Codes ohne zusätzlichen Client-JS-Overhead.
- **Zukunftssicheres In-App-Update-System:** JSON-Endpunkte (`/api/apps`, `/api/apps/[id]`) und Deep-Link-Weiterleitung (`/update/[id]`) ermöglichen deinen Android-Apps, neue APK-Releases zu erkennen und direkt zur passenden Download-Ansicht weiterzuleiten.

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
  webUrl: "https://meine-app.vercel.app", // optional
  minAndroid: "Android 8.0+", // optional
}
```

---

## In-App APK-Update-Anbindung (für zukünftige App-Updates)

### 1. Update-Check in der App per JSON-API

Deine Android-Apps (AniPulse, Aufgabenliste usw.) können beim Start oder periodisch prüfen, ob eine neue APK-Version verfügbar ist:

```http
GET https://<deine-app-hub-domain>/api/apps/anipulse?current=2.0.12&currentCode=12
```

Beispiel-Antwort:

```json
{
  "id": "anipulse",
  "name": "AniPulse",
  "latestVersion": "v2.0.13",
  "versionCode": 13,
  "sizeLabel": "8,7 MB",
  "downloadUrl": "https://github.com/lucabose80-cmd/AniTracker/releases/download/android-latest/AniPulse.apk",
  "updatePageUrl": "https://<deine-app-hub-domain>/?app=anipulse&update=1",
  "sha256": "c46030489ae7522ff06e7fa0b2c9f0e96f1e165359d61e69a9d89096945ad910",
  "updateCheck": {
    "currentVersion": "v2.0.12",
    "currentVersionCode": 12,
    "updateAvailable": true
  }
}
```

### 2. Nutzer aus der App auf die Website weiterleiten

Wenn `updateCheck.updateAvailable === true` ist, kannst du den Nutzer einfach im Browser auf den Deep-Link leiten:

```text
https://<deine-app-hub-domain>/update/anipulse?current=2.0.12&currentCode=12
```

Die Route `/update/[id]` leitet automatisch weiter auf `/?app=anipulse&update=1&current=2.0.12&currentCode=12`, wodurch ganz oben auf der Seite das **Update-Banner mit Versionsvergleich (`v2.0.12 → v2.0.13`) und direktem Download-Button** erscheint.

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
