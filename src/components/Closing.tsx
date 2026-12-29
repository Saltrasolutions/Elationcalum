import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOOK } from "@/content/services";

export function Closing({ title = "Your next chapter starts here.", text = "Whatever you’re working towards, let’s build a plan to get you there." }) {
  return (
    <section className="band bg-paper">
      <div className="wrap">
        <h2 className="display rise max-w-[10em] text-[clamp(54px,9vw,164px)] text-blue">{title}</h2>
        <div className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-ink/20 pt-8 lg:mt-14 lg:flex-row lg:items-center">
          <p className="lead max-w-[46ch]">{text}</p>
          <Link href={BOOK} className="btn btn-blue max-sm:w-full">Book your free consultation<ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
