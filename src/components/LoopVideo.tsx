"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { name: "run-solo" | "run-elation" | "run-side" | "stride"; poster: StaticImageData; alt: string; sizes: string; eager?: boolean; className?: string };

/** Silent background footage that starts by itself, with a matching still underneath while it loads.
 *  The tag is written as plain HTML because React leaves `muted` out of server markup, and phones
 *  only allow autoplay when it is there. `eager` puts the video in the page's first HTML. */
export function LoopVideo({ name, poster, alt, sizes, eager = false, className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);

  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "700px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const el = box.current;
    const v = el?.querySelector("video");
    if (!el || !v) return;
    let seen = true;
    // Browsers can refuse the first attempt (Low Power Mode, a background tab): try again on the next sign of life.
    const play = () => { if (seen && v.paused) { v.muted = true; v.play().catch(() => {}); } };
    play();
    // Only footage on screen runs, which keeps scrolling smooth and saves battery.
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) play(); else v.pause(); }, { rootMargin: "120px" });
    io.observe(el);
    const events = ["touchstart", "click", "scroll"] as const;
    const stop = () => events.forEach((x) => window.removeEventListener(x, play));
    events.forEach((x) => window.addEventListener(x, play, { passive: true }));
    v.addEventListener("playing", stop, { once: true });
    document.addEventListener("visibilitychange", play);
    return () => { stop(); io.disconnect(); document.removeEventListener("visibilitychange", play); };
  }, [near]);

  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <Image src={poster} alt={alt} fill sizes={sizes} preload={eager} className="object-cover object-[inherit]" />
      {near && (
        <div aria-hidden="true" className="absolute inset-0 object-[inherit]" dangerouslySetInnerHTML={{
          __html: `<video autoplay muted loop playsinline disablepictureinpicture tabindex="-1" class="size-full object-cover object-[inherit]"><source src="/media/${name}-hd.mp4" type="video/mp4" media="(min-width: 1024px)"><source src="/media/${name}.mp4" type="video/mp4"></video>`,
        }} />
      )}
    </div>
  );
}
