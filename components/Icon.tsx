export function Mark({ className = "h-5 w-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden><path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>);
}
export function Check() {
  return (<svg className="mt-1 h-4 w-4 shrink-0 text-pink" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
}
