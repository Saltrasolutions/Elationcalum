import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { enquire, services } from "@/content/services";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Personal training prices in Glasgow",
  description: "1-to-1 coaching from Calum McNeill is £35 per hour, 2-to-1 is £25 per hour, small group PT is £20 and online coaching is £99. Paid in 4-week blocks.",
  alternates: { canonical: "/prices" },
};

export default function Prices() {
  return (
    <>
      <section className="on-dark bg-navy pb-[300px] pt-36 text-white lg:pt-44">
        <div className="wrap grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="head h-xl">Clear prices. No guesswork.</h1>
          <p className="lead max-w-[44ch] text-white/90">All coaching options are structured around 4-week payment blocks. Get in touch to discuss which option is best suited to your goals.</p>
        </div>
      </section>
      <section aria-label="Coaching prices" className="-mt-[236px] pb-20 lg:pb-32">
        <ul className="wrap grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-0">
          {services.map((s, i) => (
            <li key={s.id} className={`flex flex-col p-7 xl:px-7 xl:py-9 ${i === 0 ? "on-dark bg-blue text-white" : "border border-rule bg-white xl:border-l-0"}`}>
              <h2 className="head text-[21px] xl:min-h-[2.1em]">{s.name}</h2>
              <p className="head mt-7 text-[clamp(68px,6vw,92px)] !leading-[.85]">{s.price}</p>
              <p className="mt-4 min-h-[3.2em]"><strong>{s.unit && <>{s.unit}<br /></>}</strong><span className={i ? "text-mute" : "text-white/85"}>Paid in 4-week blocks</span></p>
              <ul className={`mt-6 flex-1 border-t text-[16px] leading-snug ${i ? "border-rule" : "border-white/40"}`}>
                {s.includes.map((x) => <li key={x} className={`flex gap-2.5 border-b py-3 ${i ? "border-rule" : "border-white/25"}`}><Check size={18} strokeWidth={2.6} className={`mt-0.5 shrink-0 ${i ? "text-blue" : ""}`} aria-hidden />{x}</li>)}
              </ul>
              <Link href={enquire(s.id)} aria-label={`Enquire about ${s.name}`} className={`btn mt-8 ${i ? "btn-blue" : "btn-white"}`}>Enquire<ArrowRight size={20} aria-hidden /></Link>
            </li>
          ))}
        </ul>
        <div className="wrap mt-8 flex flex-wrap items-center gap-x-4">
          <p>Interested in classes, bootcamps or sports-specific training?</p>
          <Link href="/contact#enquire" className="link text-blue">Ask Calum for details</Link>
        </div>
      </section>
      <Taster title="Try a session first." text="Experience coaching with Calum before committing to a package." cta="Claim your free taster" />
      <section id="cancellation" className="py-20 lg:py-28" aria-labelledby="cancel-h">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 id="cancel-h" className="head h-md lg:col-span-4">Cancellation policy</h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            <div className="border-t-2 border-ink pt-5"><dt className="font-bold">The day before</dt><dd className="mt-2 text-mute">Sessions cancelled the day before won’t be charged. Your session is banked and can be rearranged for another day.</dd></div>
            <div className="border-t-2 border-ink pt-5"><dt className="font-bold">On the day</dt><dd className="mt-2 text-mute">Sessions cancelled on the day they are scheduled will be charged.</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
