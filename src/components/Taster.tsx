import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enquire } from "@/content/services";

const facts = [["Length", "45 minutes"], ["Where", "In person, at Elation"], ["Price", "Free"]];

export function Taster({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section className="on-dark band bg-deep text-white" aria-label="Free taster session">
      <div className="wrap grid gap-x-[7vw] gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h2 className="display rise text-[clamp(54px,7.6vw,138px)]">{title}</h2>
        <div>
          <p className="lead max-w-[44ch] text-white/90">{text}</p>
          <dl className="mt-8 border-t border-white/25">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[110px_1fr] border-b border-white/25 py-4"><dt className="text-white/70">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <Link href={enquire("taster")} className="btn btn-white mt-9 max-sm:w-full">{cta}<ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
