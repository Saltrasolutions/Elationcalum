import Link from "next/link";
import { ArrowRight } from "lucide-react";
import poster from "@/assets/run-elation.jpg";
import { enquire } from "@/content/services";
import { LoopVideo } from "./LoopVideo";

const facts = [["Length", "45 minutes"], ["Where", "In person, at Elation"], ["Price", "Free"]];

export function Taster({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="on-dark overflow-hidden bg-deep text-white" aria-label="Free taster session">
      <div className="grid lg:grid-cols-2">
        <LoopVideo name="run-elation" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes="(min-width:1024px) 50vw, 100vw"
          className="relative aspect-[4/5] object-[50%_22%] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[min(860px,100svh)]" />
        <div className="flex flex-col justify-center px-[max(22px,5vw)] py-16 lg:px-[6.5vw] lg:py-28">
          <h2 className="display d-lg rise">{title}</h2>
          <p className="lead mt-7 max-w-[44ch] text-white/90">{text}</p>
          <dl className="mt-10 max-w-[560px] border-t border-white/25">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[110px_1fr] border-b border-white/25 py-4"><dt className="text-white/70">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <Link href={enquire("taster")} className="btn btn-white mt-10 self-start max-sm:w-full">{cta}<ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
