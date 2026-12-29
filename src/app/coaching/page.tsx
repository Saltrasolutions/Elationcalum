import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import crew from "@/assets/crew.jpg";
import { BOOK, enquire, extras, onlinePrep, services } from "@/content/services";
import { ServiceNav } from "@/components/ServiceNav";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Coaching: 1-to-1, 2-to-1, small group and online",
  description: "Compare 1-to-1, 2-to-1, small group and online coaching with Calum McNeill, including programming, nutritional advice and weekly check-ins.",
  alternates: { canonical: "/coaching" },
};

const looks = ["bg-coal", "bg-graphite", "light bg-pale text-coal", "bg-coal"];
const steps = [
  ["Talk", "Book a free consultation and tell Calum what you’re working towards."],
  ["Try", "Come in for a free 45-minute session at Elation."],
  ["Train", "Choose the coaching that suits you, paid in 4-week blocks."],
];

export default function Coaching() {
  return (
    <>
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-coal lg:min-h-svh">
        <Image src={crew} alt="A training group on the turf, in front of a wall of HYROX finisher patches" fill preload sizes="(min-width:1024px) 100vw, 170vw" className="-z-10 object-cover object-[50%_0%] max-lg:!h-[62svh]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-coal from-28% via-coal/55 via-50% to-transparent to-72% lg:from-4% lg:via-coal/50 lg:via-32% lg:to-62%" />
        <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-linear-to-b from-coal/80 to-transparent" />
        <div className="wrap grid items-end gap-x-10 gap-y-6 pb-14 pt-[46svh] lg:grid-cols-[1fr_auto] lg:pb-16">
          <h1 className="display text-[25vw] lg:text-[min(14.6vw,270px)]"><span className="line"><span>Coaching</span></span>{" "}<span className="line"><span>that fits you.</span></span></h1>
          <p className="lead hero-in lg:pb-3">How do you want to train?</p>
        </div>
      </section>
      <ServiceNav />

      {services.map((s, i) => {
        const light = i === 2;
        const rule = light ? "border-coal/25" : "border-line";
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-[132px] overflow-hidden ${looks[i]}`}>
            <div className="wrap py-[clamp(72px,9vw,160px)]">
              <h2 id={`${s.id}-h`} className={`display d-max slide ${i % 2 ? "lg:text-right [--from:7vw]" : ""}`}><span className="whitespace-nowrap">{s.name.split(" ")[0]}</span> {s.name.split(" ").slice(1).join(" ")}</h2>
              <div className="mt-10 grid gap-x-[5vw] gap-y-10 lg:mt-16 lg:grid-cols-12">
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                  <p className={`lead font-semibold ${light ? "text-blue" : "text-electric"}`}>{s.when}</p>
                  <p className="say mt-3 max-w-[22ch]">{s.line}</p>
                  {s.id === "online" && <p className="lead mt-6 max-w-[40ch] text-mute"><span className="font-semibold text-white">Event preparation:</span> {onlinePrep}.</p>}
                  <p className="mt-10 flex flex-wrap items-end gap-x-5 gap-y-2"><span className="display d-lg !leading-[.76]">{s.price}</span><span className="leading-snug">{s.unit && <span className="block font-semibold">{s.unit}</span>}<span className={light ? "text-coal/75" : "text-mute"}>Paid in 4-week blocks</span></span></p>
                  <Link href={enquire(s.id)} className="btn btn-blue mt-9 max-lg:hidden">Enquire about this coaching<ArrowRight size={19} aria-hidden /></Link>
                </div>
                <ul className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : ""}`}>
                  {s.includes.map((x) => <li key={x} className={`display border-t py-[.36em] text-[clamp(29px,3.1vw,58px)] !font-semibold !leading-[.95] last:border-b ${rule}`}>{x}</li>)}
                </ul>
                <Link href={enquire(s.id)} className="btn btn-blue sm:justify-self-start lg:hidden">Enquire about this coaching<ArrowRight size={19} aria-hidden /></Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="band bg-graphite" aria-labelledby="start">
        <div className="wrap">
          <h2 id="start" className="display d-xl slide">How to get started</h2>
          <ol className="mt-14 lg:mt-24 lg:flex lg:items-start">
            {steps.map(([word, text], i) => (
              <li key={word} className={`border-t-4 border-blue pb-12 pt-6 lg:flex-1 lg:pb-0 lg:pr-[4vw] ${["", "lg:mt-[7vw]", "lg:mt-[14vw]"][i]}`}><h3 className="display d-xl">{word}</h3><p className="lead mt-5 max-w-[30ch] text-mute">{text}</p></li>
            ))}
          </ol>
          <Link href={BOOK} className="btn btn-blue mt-4 max-sm:w-full lg:-mt-14">Book your free consultation<ArrowRight size={19} aria-hidden /></Link>
        </div>
      </section>

      <section className="bg-coal py-20 lg:py-32" aria-labelledby="also">
        <div className="wrap">
          <h2 id="also" className="lead font-semibold text-electric">Also with Calum</h2>
          <div className="mt-6">
            {extras.map((x) => (
              <div key={x.id} className="grid items-end gap-x-10 gap-y-5 border-t border-line py-9 lg:grid-cols-[1fr_auto] lg:py-12">
                <div><h3 className="display d-lg">{x.name}</h3><p className="lead mt-4 text-mute">{x.line}</p></div>
                <Link href={enquire(x.id)} className="btn btn-line max-sm:w-full">Enquire about this coaching<ArrowRight size={19} aria-hidden /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Taster title="Try it before you decide." text="Not sure which option is right for you? Come in, meet Calum and experience a session for yourself." cta="Book your free session" />
    </>
  );
}
