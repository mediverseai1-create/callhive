export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xl font-medium tracking-tight ${dark ? "text-ink" : "text-white"}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" stroke="#fb66ff" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" fill="#fb66ff" />
      </svg>
      callhive
    </span>
  );
}
