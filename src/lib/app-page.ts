/** Herkunft „Web-Version der App“: Dort ist noch keine APK installiert. */
const WEB_ORIGIN = "web";

/** Seite, die nur diese eine App zeigt. */
export function getAppPagePath(id: string): string {
  return `/app/${encodeURIComponent(id)}`;
}

/** Kommt der Aufruf aus einer installierten APK, die aktualisiert werden soll? */
export function isUpdateIntent(params: Pick<URLSearchParams, "get">): boolean {
  const from = params.get("from")?.trim().toLowerCase() ?? "";
  if (from === WEB_ORIGIN) return false;

  const update = params.get("update")?.trim().toLowerCase() ?? "";
  return update === "1" || update === "true" || from !== "";
}
