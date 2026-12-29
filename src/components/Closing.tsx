import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import group from "@/assets/group.jpg";
import { BOOK } from "@/content/services";

export function Closing({ title = "Your next chapter starts here.", text = "Whatever you’re working towards, let’s build a plan to get you there." }) {
  return (
    <section className="on-dark relative isolate flex min-h-[min(900px,100svh)] items-end overflow-hidden bg-navy text-white">
      <Image src={group} alt="A training group on the turf, in front of a wall of HYROX finisher patches" sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover object-[50%_66%] max-lg:object-[46%_50%]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/65 via-42% to-navy/10 to-80%" />
      <div className="wrap pb-28 pt-[52svh] lg:pb-24">
        <h2 className="display d-xl rise max-w-[11em]">{title}</h2>
        <div className="mt-8 flex flex-col items-start justify-between gap-8 border-t border-white/25 pt-8 lg:flex-row lg:items-center">
          <p className="lead max-w-[46ch]">{text}</p>
          <Link href={BOOK} className="btn btn-white max-sm:w-full">Book your free consultation<ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
