import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enquire } from "@/content/services";

const facts = [["Length", "45 minutes"], ["Where", "In person, at Elation"], ["Price", "Free"]];

export function Taster({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="overflow-hidden bg-blue py-[clamp(72px,8.5vw,150px)]" aria-label="Free taster session">
      <div className="wrap">
        <h2 className="display slide text-[clamp(82px,14.6vw,276px)]">{title}</h2>
        <div className="mt-12 grid gap-x-[5vw] gap-y-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="say">{text}</p>
            <Link href={enquire("taster")} className="btn btn-white mt-9 !min-h-[66px] !px-9 !text-[18px] max-sm:w-full">{cta}<ArrowRight size={20} aria-hidden /></Link>
          </div>
          <dl className="grid lg:col-span-7 lg:grid-cols-3">
            {facts.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-5 border-t border-white/50 py-4 lg:block lg:pt-5"><dt>{k}</dt><dd className="display d-md text-right lg:mt-10 lg:max-w-[6em] lg:text-left">{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
