import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import patch from "@/assets/patch.jpg";
import poster from "@/assets/run-solo.jpg";
import { site } from "@/content/site";
import { BOOK } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { Closing } from "@/components/Closing";
import { GoalPicker } from "@/components/GoalPicker";
import { LoopVideo } from "@/components/LoopVideo";
import { Moments } from "@/components/Moments";
import { Taster } from "@/components/Taster";
import { Testimonials } from "@/components/Testimonials";

const pillars = [
  ["Strength", "Get stronger than you were."],
  ["Endurance", "Keep going for longer."],
  ["Performance", "Train for the event."],
  ["Confidence", "See what you can do."],
];

export default function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white">
        <LoopVideo name="run-solo" poster={poster} eager alt="Calum running on a treadmill" sizes="(min-width:1024px) 60vw, 100vw"
          className="absolute inset-x-0 top-0 -z-10 h-[70svh] object-[50%_38%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[58vw] lg:object-[50%_52%]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-navy from-36% via-navy/55 via-54% to-navy/10 to-72% lg:bg-linear-to-r lg:from-42% lg:via-navy/55 lg:via-56% lg:to-transparent lg:to-72%" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[26%] bg-linear-to-t from-navy to-transparent max-lg:hidden" />
        <div className="wrap pb-10 pt-[44svh] lg:pb-14 lg:pt-32">
          <div className="hero-in">
            <h1 className="display d-xl"><span className="block">Build strength.</span><span className="block">Find your limits.</span><span className="block">Go beyond them.</span></h1>
            <p className="lead mt-6 max-w-[52ch] text-white/85 lg:mt-9">Personal training and performance coaching designed around you. Whether your goal is to get stronger, build muscle, improve your fitness, take on your first HYROX or achieve something you never thought possible, let’s get there together.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
              <Link href={BOOK} className="btn btn-blue">Book your free consultation<ArrowRight size={18} aria-hidden /></Link>
              <Link href="/coaching" className="btn btn-line">Explore coaching</Link>
            </div>
            <div className="mt-8 flex items-center justify-between lg:mt-20 lg:justify-start lg:gap-14">
              <p className="flex items-center gap-2.5 text-[15px] text-white/85"><MapPin size={17} strokeWidth={1.6} aria-hidden />Glasgow, {site.gym}</p>
              <a href="#pillars" className="flex min-h-11 items-center gap-3 text-[15px] text-white/85"><span className="relative block h-9 w-px overflow-hidden bg-white/25"><span className="cue block size-full bg-white" /></span>Scroll</a>
            </div>
          </div>
        </div>
      </section>

      <section id="pillars" className="on-dark bg-navy pb-16 text-white lg:pb-24" aria-label="Coaching philosophy">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
          {pillars.map(([word, text]) => (
            <li key={word} className="border-t border-white/25 pt-5"><h2 className="title t-md">{word}</h2><p className="mt-1.5 text-white/70 max-sm:text-[15px]">{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="goals">
        <div className="wrap">
          <h2 id="goals" className="title t-lg mb-12 max-w-[16ch] lg:mb-20">What are you working towards?</h2>
          <GoalPicker />
        </div>
      </section>

      <section className="band bg-paper" aria-labelledby="intro">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:order-2 lg:col-span-5 lg:col-start-8"><div className="photo relative aspect-[4/5]">
            <Image src={patch} alt="Calum smiling and holding a HYROX Poznań patch" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[100%_10%]" />
          </div></div>
          <div className="lg:col-span-6">
            <h2 id="intro" className="title rise text-[clamp(29px,3.15vw,52px)] !leading-[1.16]">I’m Calum, a personal trainer based at {site.gym} in Glasgow. I help people build strength, improve their fitness and <span className="text-blue">discover what they’re truly capable of.</span></h2>
            <Link href="/about" className="link mt-9 text-lg">Get to know me<ArrowRight size={19} strokeWidth={1.7} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <Taster title="Your first session is on me." text="Not sure if personal training is right for you? Come in, meet Calum and experience a session for yourself." cta="Book your free session" />
      <Testimonials items={testimonials} />
      <Moments />
      <Closing />
    </>
  );
}
