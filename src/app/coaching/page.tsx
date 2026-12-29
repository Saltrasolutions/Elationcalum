import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import group from "@/assets/group.jpg";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import side from "@/assets/run-side.jpg";
import solo from "@/assets/run-solo.jpg";
import { enquire, extras, onlinePrep, services } from "@/content/services";
import { LoopVideo } from "@/components/LoopVideo";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Coaching: 1-to-1, 2-to-1, small group and online",
  description: "Compare 1-to-1, 2-to-1, small group and online coaching with Calum McNeill, including programming, nutritional advice and weekly check-ins.",
  alternates: { canonical: "/coaching" },
};

const photos: Record<string, { img: StaticImageData; alt: string; at: string; video?: "run-solo" | "run-side" }> = {
  "1-to-1": { img: solo, alt: "Calum running on a treadmill", at: "40% 45%", video: "run-solo" },
  "2-to-1": { img: side, alt: "Calum and a training partner running on treadmills side by side", at: "50% 25%", video: "run-side" },
  "small-group": { img: group, alt: "A training group on the turf, in front of a wall of HYROX finisher patches", at: "50% 58%" },
  online: { img: race, alt: "Calum running a race in Glasgow, wearing number 959", at: "50% 30%" },
};

export default function Coaching() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[64vw]"><Image src={row} alt="" fill preload sizes="(min-width:1024px) 64vw, 100vw" className="object-cover object-[8%_40%] opacity-90 lg:object-[0%_36%] lg:opacity-100" /></div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy from-20% via-navy/70 via-55% to-navy/20 lg:from-navy lg:from-12% lg:via-navy/25 lg:via-45% lg:to-navy/45" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-36% to-transparent to-58% max-lg:hidden" />
        <div className="wrap pb-14 pt-[336px] lg:pb-20 lg:pt-[260px]">
          <h1 className="display d-xl max-w-[12em] lg:max-w-[6em]">Coaching that fits you.</h1>
          <p className="lead mt-6">How do you want to train?</p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="flex min-h-[62px] items-center justify-between gap-3 border-t border-white/40 py-3 text-lg font-medium transition-colors hover:border-electric hover:text-electric">{s.when}<ArrowDown size={18} strokeWidth={1.6} aria-hidden /></a></li>
            ))}
          </ul>
        </div>
      </section>

      {services.map((s, i) => {
        const p = photos[s.id];
        const flip = i % 2 === 1;
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-[76px] ${flip ? "bg-paper" : ""}`}>
            <div className={`mx-auto grid max-w-[1520px] ${flip ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}>
              <div className={`photo relative aspect-[5/4] lg:aspect-auto lg:min-h-[760px] ${flip ? "lg:order-2" : ""}`}>
                {p.video
                  ? <LoopVideo name={p.video} poster={p.img} alt={p.alt} sizes="(min-width:1024px) 42vw, 100vw" className={`absolute inset-0 ${p.video === "run-solo" ? "object-[40%_45%]" : "object-[50%_30%]"}`} />
                  : <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" style={{ objectPosition: p.at }} />}
              </div>
              <div className="flex flex-col justify-center px-[max(22px,5vw)] py-14 lg:py-24">
                <h2 id={`${s.id}-h`} className="title t-lg">{s.name}</h2>
                <p className="lead mt-5">{s.line}</p>
                <div className="mt-9 grid gap-x-12 gap-y-8 xl:grid-cols-[auto_minmax(0,1fr)]">
                  <p><span className="title block text-[clamp(60px,5.4vw,88px)] !leading-[.9]">{s.price}</span>
                    <span className="mt-4 block font-medium">{s.unit && <>{s.unit}<br /></>}<span className="font-normal text-mute">Paid in 4-week blocks</span></span></p>
                  <ul className="border-t border-rule">
                    {s.includes.map((x) => <li key={x} className="flex items-start gap-3 border-b border-rule py-3"><Check size={20} strokeWidth={1.8} className="mt-1 shrink-0 text-blue" aria-hidden />{x}</li>)}
                  </ul>
                </div>
                {s.id === "online" && <p className="mt-6"><span className="font-semibold">Event preparation:</span> {onlinePrep}.</p>}
                <Link href={enquire(s.id)} className="btn btn-blue mt-10 self-start max-sm:w-full">Enquire about this coaching<ArrowRight size={20} aria-hidden /></Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="on-dark band bg-navy text-white" aria-labelledby="also">
        <div className="wrap">
          <h2 id="also" className="title t-lg">Also with Calum</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            {extras.map((x) => (
              <div key={x.id} className="border-t border-white/30 pt-7">
                <h3 className="title t-md">{x.name}</h3>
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
