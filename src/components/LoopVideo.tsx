"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Props = { src: string; poster: StaticImageData; alt: string; sizes: string; preload?: boolean; className?: string; buttonClass?: string };

/** Silent loop over a still image. The clip downloads only when it is near the screen, and
 *  never by itself for visitors who prefer reduced motion or have data saving on. */
export function LoopVideo({ src, poster, alt, sizes, preload, className = "", buttonClass = "bottom-4 left-4" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [load, setLoad] = useState(false);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) wanted.current = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted.current) { setLoad(true); video.current?.play().catch(() => {}); }
      else video.current?.pause();
    }, { rootMargin: "150px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (load && wanted.current) video.current?.play().catch(() => {}); }, [load]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    wanted.current = v.paused;
    if (v.paused) { setLoad(true); if (load) v.play().catch(() => {}); } else v.pause();
  };
  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <Image src={poster} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-[inherit]" />
      <video ref={video} src={load ? src : undefined} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}
        onPlaying={() => { setShown(true); setPlaying(true); }} onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover object-[inherit] transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`} />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}
        className={`on-dark absolute z-20 grid size-11 place-items-center rounded-full bg-navy/70 text-white transition-colors hover:bg-blue ${buttonClass}`}>
        {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
      </button>
    </div>
  );
}
