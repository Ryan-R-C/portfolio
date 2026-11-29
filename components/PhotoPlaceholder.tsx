/**
 * 4:5 portrait slot. Replace with next/image once the cropped photo is in
 * /public/ryan-costa.jpg (see README).
 */
export function PhotoPlaceholder({ alt }: { alt: string }) {
  return (
    <div className="photo" role="img" aria-label={alt}>
      <svg viewBox="0 0 200 220" aria-hidden="true" focusable="false">
        <circle cx="100" cy="78" r="46" />
        <path d="M10 220c6-56 44-88 90-88s84 32 90 88z" />
      </svg>
    </div>
  );
}
