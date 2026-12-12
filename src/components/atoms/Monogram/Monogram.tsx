/** "JL" monogram: two strokes that read as a J and an L sharing one baseline. */
export function Monogram({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M13 8v11.5a4.5 4.5 0 0 1-7.6 3.3M19 8v16h7"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
