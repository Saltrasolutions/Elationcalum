import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import group from "@/assets/group.jpg";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import stride from "@/assets/stride.jpg";
import run from "@/assets/run-elation.jpg";
import { enquire, extras, onlinePrep, services } from "@/content/services";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Coaching: 1-to-1, 2-to-1, small group and online",
  description: "Compare 1-to-1, 2-to-1, small group and online coaching with Calum McNeill, including programming, nutritional advice and weekly check-ins.",
  alternates: { canonical: "/coaching" },
};

const photos: Record<string, { img: StaticImageData; alt: string; at: string }> = {
  "1-to-1": { img: stride, alt: "Calum running on a treadmill", at: "50% 15%" },
  "2-to-1": { img: run, alt: "Calum and a training partner running on treadmills side by side", at: "50% 25%" },
  "small-group": { img: group, alt: "A training group on the turf, in front of a wall of HYROX finisher patches", at: "50% 58%" },
  online: { img: race, alt: "Calum running a race in Glasgow, wearing number 959", at: "50% 30%" },
};

export default function Coaching() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <Image src={row} alt="" fill preload sizes="100vw" className="-z-10 object-cover object-[0%_48%] opacity-55" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/50 to-navy/60" />
        <div className="wrap pb-14 pt-44 lg:pb-20 lg:pt-72">
          <h1 className="head h-xl max-w-[12em]">Coaching that fits you.</h1>
          <p className="lead mt-6">How do you want to train?</p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="flex min-h-[62px] items-center justify-between gap-3 border-t-2 border-white/60 py-3 text-lg font-bold transition-colors hover:border-electric hover:text-electric">{s.when}<ArrowDown size={20} aria-hidden /></a></li>
            ))}
          </ul>
        </div>
      </section>

      {services.map((s, i) => {
        const p = photos[s.id];
        const flip = i % 2 === 1;
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-[76px] ${flip ? "bg-paper" : ""}`}>
            <div className={`mx-auto grid max-w-[1600px] ${flip ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}>
              <div className={`photo relative aspect-[5/4] lg:aspect-auto lg:min-h-[760px] ${flip ? "lg:order-2" : ""}`}>
                <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" style={{ objectPosition: p.at }} />
              </div>
              <div className="flex flex-col justify-center px-[max(20px,4.5vw)] py-14 lg:py-24">
                <h2 id={`${s.id}-h`} className="head h-lg">{s.name}</h2>
                <p className="lead mt-5">{s.line}</p>
                <div className="mt-9 grid gap-x-12 gap-y-8 xl:grid-cols-[auto_minmax(0,1fr)]">
                  <p><span className="head block text-[clamp(64px,7vw,112px)] !leading-[.85] text-blue">{s.price}</span>
                    <span className="mt-4 block font-semibold">{s.unit && <>{s.unit}<br /></>}<span className="font-normal text-mute">Paid in 4-week blocks</span></span></p>
                  <ul className="border-t border-ink/25">
                    {s.includes.map((x) => <li key={x} className="flex items-start gap-3 border-b border-ink/15 py-3"><Check size={20} strokeWidth={2.6} className="mt-1 shrink-0 text-blue" aria-hidden />{x}</li>)}
                  </ul>
                </div>
                {s.id === "online" && <p className="mt-6"><strong>Event preparation:</strong> {onlinePrep}.</p>}
                <Link href={enquire(s.id)} className="btn btn-blue mt-10 self-start max-sm:w-full">Enquire about this coaching<ArrowRight size={20} aria-hidden /></Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="on-dark band bg-navy text-white" aria-labelledby="also">
        <div className="wrap">
          <h2 id="also" className="head h-lg">Also with Calum</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            {extras.map((x) => (
              <div key={x.id} className="border-t-2 border-white pt-6">
                <h3 className="head h-md">{x.name}</h3>
                <p className="lead mt-4 text-white/85">{x.line}</p>
                <Link href={enquire(x.id)} className="btn btn-line mt-8 max-sm:w-full">Enquire about this coaching<ArrowRight size={20} aria-hidden /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Taster title="Try it before you decide." text="Not sure which option is right for you? Come in, meet Calum and experience a session for yourself." cta="Book your free session" />
    </>
  );
}
