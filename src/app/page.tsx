import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import poster from "@/assets/run-solo.jpg";
import { site } from "@/content/site";
import { BOOK } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { Closing } from "@/components/Closing";
import { Goals } from "@/components/Goals";
import { InstagramLink } from "@/components/InstagramLink";
import { LoopVideo } from "@/components/LoopVideo";
import { Pillars } from "@/components/Pillars";
import { Profile } from "@/components/Profile";
import { Taster } from "@/components/Taster";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-coal">
        <LoopVideo name="run-solo" poster={poster} eager alt="Calum running on a treadmill" sizes="(min-width:1024px) 76vw, 100vw"
          className="absolute inset-x-0 top-0 -z-10 h-[82svh] object-[50%_30%] lg:inset-y-0 lg:left-auto lg:-right-[15.5vw] lg:h-full lg:w-[76vw] lg:object-[50%_36%]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-coal from-24% via-coal/50 via-48% to-transparent to-70% lg:from-6% lg:via-coal/30 lg:via-34%" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-coal from-37% via-coal/45 via-52% to-transparent to-70% max-lg:hidden" />
        <div className="wrap pb-8 pt-[46svh] lg:pb-12 lg:pt-32">
          <h1 className="display text-[15.9vw] lg:text-[min(11.6vw,22svh,215px)]">
            <span className="line"><span>Build strength.</span></span>{" "}<span className="line"><span>Find your limits.</span></span>{" "}<span className="line"><span>Go beyond them.</span></span>
          </h1>
          <div className="hero-in mt-6 grid gap-x-12 gap-y-7 lg:mt-11 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="flex flex-col gap-x-10 gap-y-7 xl:flex-row xl:items-center">
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row xl:order-2">
                <Link href={BOOK} className="btn btn-blue">Book your free consultation<ArrowRight size={19} aria-hidden /></Link>
                <Link href="/coaching" className="btn btn-line max-sm:hidden">Explore coaching</Link>
              </div>
              <p className="lead max-w-[34ch] max-xl:-order-1 max-xl:sm:max-w-none">Personal training and performance coaching designed around you.</p>
            </div>
            <div className="flex items-center justify-between gap-6 lg:pr-16">
              <p className="flex items-center gap-3 text-[15px] leading-snug"><MapPin size={20} strokeWidth={1.6} className="shrink-0 text-electric" aria-hidden /><span>Glasgow<br /><span className="text-white/75">{site.gym}</span></span></p>
              <Link href="/coaching" className="link whitespace-nowrap sm:hidden">Explore coaching</Link>
            </div>
          </div>
        </div>
      </section>
      <Pillars />
      <section className="bg-coal pt-[clamp(84px,11vw,190px)]" aria-label="Coaching with Calum">
        <p className="wrap say rise"><span className="block max-w-[34ch] lg:ml-[24vw]">Whether your goal is to get stronger, build muscle, improve your fitness, take on your first HYROX or achieve something you never thought possible, let’s get there together.</span></p>
      </section>
      <Goals />
      <Profile />
      <Testimonials items={testimonials} />
      <Taster title="Your first session is on me." text="Not sure if personal training is right for you? Come in, meet Calum and experience a free 45-minute session at Elation." cta="Book your free session" />
      <InstagramLink />
      <Closing film />
    </>
  );
}
