"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";

/** Client feedback, one swipe at a time. Renders nothing if src/content/testimonials.ts is empty. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  if (!items.length) return null;
  const go = (d: number) => track.current?.scrollBy({ left: d * ((track.current.children[1] as HTMLElement).offsetLeft - (track.current.children[0] as HTMLElement).offsetLeft), behavior: "smooth" });
  return (
    <section className="band overflow-hidden bg-graphite" aria-labelledby="words">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div><h2 id="words" className="display d-lg">In their words</h2><p className="lead mt-5 text-mute">Feedback from Calum’s clients. Names left out at their request.</p></div>
        {items.length > 1 && (
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonials" className="btn btn-line !w-[54px] !p-0"><ArrowLeft size={20} aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonials" className="btn btn-line !w-[54px] !p-0"><ArrowRight size={20} aria-hidden /></button>
          </div>
        )}
      </div>
      <div className="wrap">
        <ul ref={track} tabIndex={0} aria-label="Client testimonials" className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto lg:gap-[4vw] [scrollbar-width:none]">
          {items.map((t) => (
            <li key={t.lead} className="shrink-0 basis-[88%] snap-start border-t border-line pt-7 sm:basis-[62%] lg:basis-[42%] lg:pt-9">
              <blockquote>
                <p className="display d-md text-balance">“{t.lead}”</p>
                <p className="lead mt-6 max-w-[46ch] text-mute">“{t.quote}”</p>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
