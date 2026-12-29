"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";

/** Renders nothing until genuine testimonials are added in src/content/testimonials.ts. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  if (!items.length) return null;
  const go = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="band overflow-hidden bg-graphite" aria-labelledby="words">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="words" className="display d-lg">In their words</h2>
        {items.length > 1 && (
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonials" className="btn btn-line !w-[54px] !p-0"><ArrowLeft size={20} aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonials" className="btn btn-line !w-[54px] !p-0"><ArrowRight size={20} aria-hidden /></button>
          </div>
        )}
      </div>
      <div className="wrap">
        <ul ref={track} tabIndex={0} aria-label="Client testimonials" className="mt-12 flex snap-x snap-mandatory gap-10 overflow-x-auto [scrollbar-width:none]">
          {items.map((t) => (
            <li key={t.name + t.quote} className="flex shrink-0 basis-[88%] snap-start flex-col justify-between border-t border-line pt-7 lg:basis-[56%]">
              <blockquote className="text-[clamp(21px,2.2vw,32px)] font-medium leading-snug">“{t.quote}”</blockquote>
              <p className="mt-8"><strong className="font-semibold">{t.name}</strong>{t.detail && <span className="block text-mute">{t.detail}</span>}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
