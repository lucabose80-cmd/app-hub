const INSTALL_STEPS = [
  {
    step: "1",
    title: ".apk herunterladen & öffnen",
    detail:
      "Tippe auf „APK herunterladen“ und öffne die heruntergeladene Datei direkt über die Benachrichtigung oder den Download-Ordner.",
  },
  {
    step: "2",
    title: "„Aus dieser Quelle zulassen“",
    detail:
      "Falls Android beim ersten Sideload aus dem Browser fragt, die Berechtigung einmalig aktivieren und kurz zurück tippen.",
  },
  {
    step: "3",
    title: "Installieren (ohne Datenverlust)",
    detail:
      "Updates bügeln dank fester Signatur nahtlos über bestehende Apps — Daten & Login bleiben erhalten.",
  },
] as const;

export function InstallGuide() {
  return (
    <section id="installation" aria-labelledby="install-heading">
      <h2 id="install-heading" className="sr-only">
        Installations-Hinweis für Android
      </h2>
      <details className="disclosure glass-card rounded-2xl">
        <summary className="disclosure-summary px-5 py-4 text-sm font-semibold tracking-tight text-[var(--text-primary)] select-none sm:px-6">
          <span>Installations-Hinweis (Android · 3 Schritte)</span>
        </summary>

        <div className="space-y-4 border-t border-[var(--inset-border)] px-5 py-5 sm:px-6">
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {INSTALL_STEPS.map((item) => (
              <li key={item.step} className="flex items-start gap-3">
                <span className="glass-pill flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold">
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="glass-inset rounded-xl px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <strong className="font-semibold text-[var(--text-primary)]">
              iOS / iPhone &amp; iPad:
            </strong>{" "}
            Apple erlaubt keine APK-Installation — nutze stattdessen einfach die
            jeweilige Web-App-Adresse direkt im Browser (über „Teilen → Zum
            Home-Bildschirm“ auch wie eine App nutzbar).
          </p>
        </div>
      </details>
    </section>
  );
}
