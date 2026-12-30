import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { enquire, services } from "@/content/services";
import { Taster } from "@/components/Taster";

export const metadata: Metadata = {
  title: "Personal training prices in Glasgow",
  description: "1-to-1 coaching from Calum McNeill is £35 per hour, 2-to-1 is £25 per hour, small group PT is £20 per person, per session, and online coaching is £99. Paid in 4-week blocks.",
  alternates: { canonical: "/prices" },
};

export default function Prices() {
  return (
    <>
      <section className="overflow-hidden bg-coal pb-16 pt-36 lg:pb-24 lg:pt-48">
        <div className="wrap grid items-end gap-x-[5vw] gap-y-8 lg:grid-cols-12">
          <h1 className="display d-max lg:col-span-12"><span className="line"><span>Clear prices.</span></span>{" "}<span className="line"><span className="text-blue">No guesswork.</span></span></h1>
          <p className="lead hero-in lg:col-span-5 lg:col-start-8">All coaching options are structured around 4-week payment blocks. Get in touch to discuss which option is best suited to your goals.</p>
        </div>
      </section>

      <section aria-label="Coaching prices" className="bg-graphite">
        <ul>
          {services.map((s) => (
            <li key={s.id} className="border-b border-line">
              <div className="wrap grid gap-x-[3vw] gap-y-7 py-12 lg:grid-cols-12 lg:items-center lg:py-14">
                <div className="flex items-end justify-between gap-5 lg:contents">
                  <p className="display text-[clamp(112px,15vw,270px)] font-black !leading-[.74] lg:col-span-4">{s.price}</p>
                  <p className="text-right leading-snug lg:hidden">{s.unit && <span className="block font-semibold">{s.unit}</span>}Paid in 4-week blocks</p>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="display d-lg lg:text-[clamp(54px,5vw,92px)]">{s.name}</h2>
                  <p className="mt-3 text-mute">{s.line}</p>
                  <p className="mt-5 max-lg:hidden">{s.unit && <><span className="font-semibold">{s.unit}</span><br /></>}Paid in 4-week blocks</p>
                </div>
                <div className="lg:col-span-4">
                  <ul className="space-y-2 leading-snug">{s.includes.map((x) => <li key={x} className="flex gap-3"><Check size={20} strokeWidth={2.2} className="mt-px shrink-0 text-electric" aria-hidden />{x}</li>)}</ul>
                  <Link href={enquire(s.id)} aria-label={`Enquire about ${s.name}`} className="btn btn-blue mt-7 max-sm:w-full">Enquire<ArrowRight size={19} aria-hidden /></Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="wrap flex flex-wrap items-center gap-x-4 py-8">
          <p>Interested in classes, bootcamps or sports-specific training?</p>
          <Link href="/contact#enquire" className="link">Ask Calum for details</Link>
        </div>
      </section>

      <Taster title="Try a session first." text="Experience coaching with Calum before committing to a package." cta="Claim your free taster" />

      <section id="cancellation" className="scroll-mt-20 bg-coal py-20 lg:py-32" aria-labelledby="cancel-h">
        <div className="wrap grid gap-x-[5vw] gap-y-10 lg:grid-cols-12">
          <h2 id="cancel-h" className="display d-lg lg:col-span-5">Cancellation policy</h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-line pt-5"><dt className="display d-md">The day before</dt><dd className="mt-4 text-mute">Sessions cancelled the day before won’t be charged. Your session is banked and can be rearranged for another day.</dd></div>
            <div className="border-t border-line pt-5"><dt className="display d-md">On the day</dt><dd className="mt-4 text-mute">Sessions cancelled on the day they are scheduled will be charged.</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
