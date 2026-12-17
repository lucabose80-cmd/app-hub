import type { ReactNode } from "react";

interface ReleaseNotesMarkdownProps {
  body: string | null;
  bulletClassName?: string;
}

function renderInlineFormatting(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong
          key={index}
          className="font-semibold text-[var(--text-primary)]"
        >
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={index}
          className="glass-pill rounded px-1.5 py-0.5 font-mono text-[0.85em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export function ReleaseNotesMarkdown({
  body,
  bulletClassName = "text-[var(--text-muted)]",
}: ReleaseNotesMarkdownProps) {
  if (!body || body.trim().length === 0) {
    return (
      <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
        Aktuellster fest signierter APK-Build — direkt über eine bestehende
        Installation drüberinstallierbar, ohne Datenverlust.
      </p>
    );
  }

  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keySuffix: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`list-${keySuffix}`}
        className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
      >
        {listItems.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className={`font-bold shrink-0 ${bulletClassName}`} aria-hidden="true">
              •
            </span>
            <span>{renderInlineFormatting(item)}</span>
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(index);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2).trim());
      return;
    }

    flushList(index);
    const cleanedHeading = line.replace(/^#{1,4}\s+/, "");
    blocks.push(
      <p
        key={`p-${index}`}
        className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
      >
        {renderInlineFormatting(cleanedHeading)}
      </p>,
    );
  });

  flushList(lines.length);

  return <div className="space-y-2">{blocks}</div>;
}
