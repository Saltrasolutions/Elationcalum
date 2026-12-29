import Link from "next/link";
import { ArrowRight } from "lucide-react";
import poster from "@/assets/run-side.jpg";
import { BOOK } from "@/content/services";
import { LoopVideo } from "./LoopVideo";

/** The last word on a page. The home page runs it over footage; other pages keep it to type. */
export function Closing({ title = "Your next chapter starts here.", text = "Whatever you’re working towards, let’s build a plan to get you there.", film = false }) {
  return (
    <section className={`relative isolate overflow-hidden ${film ? "flex min-h-[92svh] items-end bg-coal" : "band bg-graphite"}`}>
      {film && (
        <>
          <LoopVideo name="run-side" poster={poster} alt="Calum running on a treadmill beside a training partner" sizes="100vw" className="absolute inset-0 -z-10 object-[50%_22%] lg:left-[22vw] lg:object-[50%_24%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-coal from-12% via-coal/55 via-52% to-coal/5" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-coal from-22% to-transparent to-62% max-lg:hidden" />
        </>
      )}
      <div className={`wrap ${film ? "py-16 lg:py-24" : ""}`}>
        <h2 className="display d-xl slide max-w-[7.2em]">{title}</h2>
        <div className="mt-9 flex flex-col items-start gap-8 lg:mt-14 lg:flex-row lg:items-center lg:gap-14">
          <Link href={BOOK} className="btn btn-blue max-sm:w-full lg:order-2">Book your free consultation<ArrowRight size={19} aria-hidden /></Link>
          <p className="lead max-w-[36ch] max-lg:-order-1">{text}</p>
        </div>
      </div>
    </section>
  );
}
