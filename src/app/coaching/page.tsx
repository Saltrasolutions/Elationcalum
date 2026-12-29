import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import group from "@/assets/group.jpg";
import poster from "@/assets/run-side.jpg";
import { enquire, extras, onlinePrep, services } from "@/content/services";
import { LoopVideo } from "@/components/LoopVideo";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Coaching: 1-to-1, 2-to-1, small group and online",
  description: "Compare 1-to-1, 2-to-1, small group and online coaching with Calum McNeill, including programming, nutritional advice and weekly check-ins.",
  alternates: { canonical: "/coaching" },
};

export default function Coaching() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <LoopVideo name="run-side" poster={poster} eager alt="Calum running on a treadmill beside a training partner" sizes="(min-width:1024px) 55vw, 100vw"
          className="absolute inset-x-0 top-0 -z-10 h-[560px] object-[50%_24%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[54vw] lg:object-[50%_22%]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[561px] bg-linear-to-t from-navy from-8% via-navy/50 via-45% to-navy/10 lg:hidden" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-navy from-46% to-transparent to-68% max-lg:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-navy from-18% to-transparent max-lg:hidden" />
        <div className="wrap pb-14 pt-[370px] lg:pb-20 lg:pt-[270px]">
          <h1 className="display d-xl lg:max-w-[6em]">Coaching that fits you.</h1>
          <p className="lead mt-6">How do you want to train?</p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="flex min-h-[62px] items-center justify-between gap-3 border-t border-white/40 py-3 text-lg font-medium transition-colors hover:border-electric hover:text-electric">{s.when}<ArrowDown size={18} strokeWidth={1.6} aria-hidden /></a></li>
            ))}
          </ul>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-[76px] ${i % 2 ? "bg-paper" : ""}`}>
          {s.id === "small-group" && (
            <div className="photo relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]"><Image src={group} alt="A training group on the turf, in front of a wall of HYROX finisher patches" fill sizes="100vw" className="object-cover object-[50%_56%] lg:object-[50%_52%]" /></div>
          )}
          <div className="wrap grid gap-x-[5vw] gap-y-9 py-16 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-5">
              <h2 id={`${s.id}-h`} className="title t-lg">{s.name}</h2>
              <p className="lead mt-4 max-w-[36ch] text-mute">{s.line}</p>
              <Link href={enquire(s.id)} className="btn btn-blue mt-9 max-lg:hidden">Enquire about this coaching<ArrowRight size={18} aria-hidden /></Link>
            </div>
            <p className="lg:col-span-3"><span className="title block text-[clamp(64px,6vw,104px)] !leading-[.86] text-blue">{s.price}</span>
              <span className="mt-4 block">{s.unit && <span className="block font-medium">{s.unit}</span>}<span className="text-mute">Paid in 4-week blocks</span></span></p>
            <div className="lg:col-span-4">
              <ul className="border-t border-rule">
                {s.includes.map((x) => <li key={x} className="flex items-start gap-3 border-b border-rule py-3"><Check size={20} strokeWidth={1.8} className="mt-1 shrink-0 text-blue" aria-hidden />{x}</li>)}
              </ul>
              {s.id === "online" && <p className="mt-5"><span className="font-semibold">Event preparation:</span> {onlinePrep}.</p>}
            </div>
            <Link href={enquire(s.id)} className="btn btn-blue sm:justify-self-start lg:hidden">Enquire about this coaching<ArrowRight size={18} aria-hidden /></Link>
          </div>
        </section>
      ))}

      <section className="on-dark band bg-navy text-white" aria-labelledby="also">
        <div className="wrap">
          <h2 id="also" className="title t-lg">Also with Calum</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
            {extras.map((x) => (
              <div key={x.id} className="border-t border-white/30 pt-7">
                <h3 className="title t-md">{x.name}</h3>
                <p className="lead mt-4 text-white/85">{x.line}</p>
                <Link href={enquire(x.id)} className="btn btn-line mt-8 max-sm:w-full">Enquire about this coaching<ArrowRight size={18} aria-hidden /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Taster title="Try it before you decide." text="Not sure which option is right for you? Come in, meet Calum and experience a session for yourself." cta="Book your free session" />
    </>
  );
}
