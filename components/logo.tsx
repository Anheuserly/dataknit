export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo" aria-label="DataKnit">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path d="M6 4.75h7.1c4.95 0 8.15 3.25 8.15 8.25s-3.2 8.25-8.15 8.25H6V4.75Z" stroke="currentColor" strokeWidth="2.3" />
        <path d="M3.75 8.5h8.85c2.85 0 4.65 1.72 4.65 4.5s-1.8 4.5-4.65 4.5H3.75" stroke="currentColor" strokeWidth="2.3" />
        <circle cx="4" cy="4.75" r="1.4" fill="#73e8b2" />
        <circle cx="4" cy="21.25" r="1.4" fill="#59c8ff" />
      </svg>
      {!compact && <span>dataknit</span>}
    </div>
  );
}
