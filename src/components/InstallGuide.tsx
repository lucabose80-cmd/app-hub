const INSTALL_STEPS = [
  {
    step: "1",
    title: ".apk herunterladen & öffnen",
    detail:
      "Tippe bei deiner App auf „APK herunterladen“ und öffne die heruntergeladene Datei in der Benachrichtigungsleiste oder im Download-Ordner.",
  },
  {
    step: "2",
    title: "Falls gefragt, „Aus dieser Quelle zulassen“ aktivieren",
    detail:
      "Android fragt beim ersten Sideload aus dem Browser einmalig nach dieser Berechtigung. Danach einfach zurück tippen.",
  },
  {
    step: "3",
    title: "Installieren",
    detail:
      "Updates können dank fester Signatur einfach drüberinstalliert werden, ohne Datenverlust oder erneutes Einloggen.",
  },
] as const;

export function InstallGuide() {
  return (
    <section id="installation" aria-labelledby="install-heading" className="mt-10">
      <h2 id="install-heading" className="sr-only">
        Installations-Hinweis für Android
      </h2>
      <details className="disclosure hc-surface rounded-3xl border border-white/[0.08] bg-[#111318]">
        <summary className="disclosure-summary px-6 py-5 text-base font-semibold tracking-tight text-zinc-100 select-none hover:text-white sm:px-8">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span>Installations-Hinweis (Android)</span>
            <span className="text-sm font-normal text-zinc-400">
              In 3 Schritten installiert &amp; nahtlos aktualisiert
            </span>
          </span>
        </summary>

        <div className="border-t border-white/[0.06] px-6 py-6 sm:px-8">
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSTALL_STEPS.map((item) => (
              <li key={item.step} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] font-mono text-xs font-semibold text-zinc-100">
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </section>
  );
}
