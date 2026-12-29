"use client";
import { useEffect, useRef } from "react";

/** Counts up once when it scrolls into view. The final number is always in the HTML. */
export function CountUp({ to }: { to: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const n = el.current;
    if (!n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - start) / 1100));
        n.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(n);
    return () => { io.disconnect(); cancelAnimationFrame(frame); n.textContent = String(to); };
  }, [to]);
  return <span ref={el} className="tabular-nums">{to}</span>;
}
