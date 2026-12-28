import type { AppConfig } from "@/config/apps";
import type { AccentClasses } from "@/lib/accents";
import type { ReleaseData } from "@/lib/github";
import { ReleaseNotesMarkdown } from "@/components/ReleaseNotesMarkdown";

interface UpdateInfoBlockProps {
  app: AppConfig;
  release: ReleaseData;
  accentClasses: AccentClasses;
  isLocked: boolean;
  className: string;
}

/** Echte Neuerungen, wenn die App sie mitliefert, sonst nur der gesicherte Stand. */
export function UpdateInfoBlock({
  app,
  release,
  accentClasses,
  isLocked,
  className,
}: UpdateInfoBlockProps) {
  const { appVersion, version, changes, updatedAtFormatted } = release;
  const accentText = isLocked
    ? "text-[var(--text-muted)]"
    : accentClasses.accentText;
  const notes = app.hasGenericReleaseNotes ? null : release.releaseNotes;
  const hasChanges = changes.length > 0;

  const heading = hasChanges
    ? `Neu in Version ${appVersion ?? ""}`.trim()
    : notes
      ? "Zu dieser APK"
      : "Stand der App";

  return (
    <div
      className={`rounded-2xl ${className} ${
        isLocked ? "glass-inset" : `border ${accentClasses.updateBox}`
      }`}
    >
      <p
        className={`text-xs font-semibold uppercase tracking-wider ${accentText}`}
      >
        {heading}
      </p>

      {hasChanges ? (
        <ReleaseNotesMarkdown
          body={changes.map((change) => `- ${change}`).join("\n")}
          bulletClassName={accentText}
        />
      ) : notes ? (
        <ReleaseNotesMarkdown body={notes} bulletClassName={accentText} />
      ) : null}

      {appVersion || !notes ? (
        <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {version ? `APK-Build ${version}` : "Fest signierte APK"}
          {updatedAtFormatted ? ` vom ${updatedAtFormatted}` : ""}.{" "}
          {appVersion
            ? `Nach dem ersten Start lädt die App ihre aktuelle Version ${appVersion} selbst nach.`
            : "Neue Inhalte lädt die App nach dem Start selbst nach."}
        </p>
      ) : null}
    </div>
  );
}
