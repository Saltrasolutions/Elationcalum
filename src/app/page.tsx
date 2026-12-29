import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Dumbbell, Flag, Gauge, Route } from "lucide-react";
import patch from "@/assets/patch.jpg";
import poster from "@/assets/run-solo.jpg";
import { BOOK } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { Closing } from "@/components/Closing";
import { GoalPicker } from "@/components/GoalPicker";
import { LoopVideo } from "@/components/LoopVideo";
import { Moments } from "@/components/Moments";
import { Taster } from "@/components/Taster";
import { Testimonials } from "@/components/Testimonials";

const pillars = [
  { Icon: Dumbbell, word: "Strength", text: "Get stronger than you were." },
  { Icon: Route, word: "Endurance", text: "Keep going for longer." },
  { Icon: Gauge, word: "Performance", text: "Train for the event." },
  { Icon: Flag, word: "Confidence", text: "See what you can do." },
];

export default function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white">
        <LoopVideo src="/media/run-solo.mp4" poster={poster} preload alt="Calum running on a treadmill" sizes="(min-width:1024px) 56vw, 100vw"
          className="absolute inset-x-0 top-0 -z-10 h-[66svh] object-[50%_35%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[52vw] lg:object-[50%_55%]"
          buttonClass="right-4 top-[88px] lg:right-7 lg:top-[100px]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-navy from-40% via-navy/60 via-54% to-transparent to-68% lg:bg-linear-to-r lg:from-44% lg:via-navy/80 lg:via-52% lg:to-66%" />
        <div className="wrap pb-10 pt-[46svh] lg:pb-14 lg:pt-32">
          <div className="hero-in">
            <h1 className="head h-hero"><span className="block">Build strength.</span><span className="block">Find your limits.</span><span className="block text-electric">Go beyond them.</span></h1>
            <p className="lead mt-6 max-w-[54ch] text-white/90 lg:mt-8">Personal training and performance coaching designed around you. Whether your goal is to get stronger, build muscle, improve your fitness, take on your first HYROX or achieve something you never thought possible, let’s get there together.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={BOOK} className="btn btn-blue">Book your free consultation<ArrowRight size={20} aria-hidden /></Link>
              <Link href="/coaching" className="btn btn-line">Explore coaching</Link>
            </div>
            <div className="mt-7 flex items-center justify-between lg:mt-16 lg:justify-start lg:gap-8">
              <p className="font-semibold uppercase">Glasgow | Elation Fitness Training</p>
              <a href="#pillars" aria-label="Scroll down" className="relative block h-14 w-11"><span className="absolute inset-y-0 left-1/2 w-0.5 overflow-hidden bg-white/25"><span className="cue block size-full bg-white" /></span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="pillars" className="on-dark bg-blue text-white" aria-label="Coaching philosophy">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ Icon, word, text }, i) => (
            <li key={word} className={`border-white/35 py-9 lg:border-l lg:px-7 lg:py-14 lg:last:border-r ${i % 2 ? "border-l pl-4" : "pr-4"} ${i < 2 ? "border-b lg:border-b-0" : ""}`}>
              <Icon size={38} strokeWidth={1.5} aria-hidden />
              <h2 className="head mt-6 text-[clamp(16px,1.75vw,27px)] lg:mt-14">{word}</h2>
              <p className="mt-2 text-white/85 max-sm:text-[15px]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="goals">
        <div className="wrap">
          <h2 id="goals" className="head h-lg mb-12 max-w-[15ch] lg:mb-20">What are you working towards?</h2>
          <GoalPicker />
        </div>
      </section>

      <Taster title="Your first session is on me." text="Not sure if personal training is right for you? Come in, meet Calum and experience a session for yourself." cta="Book your free session" />

      <section className="bg-paper" aria-labelledby="intro">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="photo relative aspect-[4/5] lg:aspect-auto lg:min-h-[820px]">
            <Image src={patch} alt="Calum smiling and holding a HYROX Poznań patch" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[100%_20%]" />
          </div>
          <div className="flex flex-col justify-center px-[max(20px,4.5vw)] py-16 lg:py-24">
            <h2 id="intro" className="head h-xl">I’m Calum.</h2>
            <p className="mt-8 max-w-[30ch] text-[clamp(21px,2vw,29px)] font-medium leading-snug">A personal trainer based at Elation Fitness Training in Glasgow. I help people build strength, improve their fitness and discover what they’re truly capable of.</p>
            <Link href="/about" className="btn btn-blue mt-10 self-start">Get to know me<ArrowRight size={20} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <Testimonials items={testimonials} />
      <Moments />
      <Closing />
    </>
  );
}
