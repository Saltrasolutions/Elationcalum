import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enquire } from "@/content/services";
import { CountUp } from "./CountUp";
import { Lanes } from "./Lanes";

export function Taster({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-blue text-white" aria-label="Free taster session">
      <Lanes className="-z-10 text-white/12" />
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-20 grid-cols-[minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)] lg:py-28">
        <p className="block">
          <span className="head block text-[clamp(150px,46vw,300px)] lg:text-[clamp(240px,27vw,400px)] !leading-[.74] !tracking-[-.06em]"><CountUp to={45} /></span>
          <span className="head h-md block mt-7 lg:mt-9">minutes, free</span>
        </p>
        <div>
          <h2 className="head h-lg">{title}</h2>
          <p className="lead mt-6 max-w-[48ch]">{text}</p>
          <p className="mt-4 font-bold">Free 45-minute taster session, for in-person coaching.</p>
          <Link href={enquire("taster")} className="btn btn-white mt-8 max-sm:w-full">{cta}<ArrowRight size={20} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
