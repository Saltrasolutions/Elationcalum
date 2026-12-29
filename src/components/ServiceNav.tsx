"use client";
import { useEffect, useState } from "react";
import { services } from "@/content/services";

/** Sticks under the header and marks the coaching option being read. */
export function ServiceNav() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setNow(e.target.id); else setNow((n) => (n === e.target.id ? "" : n));
    }), { rootMargin: "-45% 0px -54% 0px" });
    services.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Coaching options" className="sticky top-[75px] z-30 border-b border-line bg-coal lg:top-[83px]">
      <ul className="wrap grid grid-cols-4 gap-x-3 lg:gap-x-8">
        {services.map((s) => (
          <li key={s.id}><a href={`#${s.id}`} aria-current={now === s.id ? "true" : undefined}
            className="relative flex min-h-[58px] items-center text-[14px] font-medium leading-tight text-mute transition-colors before:absolute before:inset-x-0 before:-bottom-px before:h-[3px] before:origin-left before:scale-x-0 before:bg-blue before:transition-transform before:duration-500 hover:text-white aria-[current=true]:text-white aria-[current=true]:before:scale-x-100 sm:text-[16px]">
            <span className="sm:hidden">{s.name.replace(/ (Coaching|PT)$/, "")}</span><span className="max-sm:hidden">{s.name}</span></a></li>
        ))}
      </ul>
    </nav>
  );
}
