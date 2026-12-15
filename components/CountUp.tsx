"use client";
import { useEffect, useRef, useState } from "react";
/** Animates the first number found in `value` (e.g. "+25%", "120%", "10hrs"). */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null); const [n, setN] = useState(m ? 0 : null as number | null);
  useEffect(() => {
    if (!m || !ref.current) return; const target = parseFloat(m[2].replace(",", ""));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1100); setN(Math.round(target * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    io.observe(ref.current); return () => io.disconnect(); // eslint-disable-next-line
  }, []);
  if (!m) return <>{value}</>;
  return <span ref={ref}>{m[1]}{n}{m[3]}</span>;
}
