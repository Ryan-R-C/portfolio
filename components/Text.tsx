/**
 * Renders copy and marks [bracketed] placeholders so gaps stay visible
 * until the real text is written (see "Pendências" in the design brief).
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span key={i} className="ph">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export const isPlaceholder = (s: string) => /^\[[^\]]+\]$/.test(s.trim());
