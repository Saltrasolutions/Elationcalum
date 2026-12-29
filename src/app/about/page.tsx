import type { Metadata } from "next";
import Image from "next/image";
import { Award, HeartPulse, ShieldCheck, Timer, Trophy } from "lucide-react";
import patch from "@/assets/patch.jpg";
import race from "@/assets/race.jpg";
import sled from "@/assets/sled.jpg";
import poster from "@/assets/run-elation.jpg";
import { Closing } from "@/components/Closing";
import { Lanes } from "@/components/Lanes";
import { LoopVideo } from "@/components/LoopVideo";

export const metadata: Metadata = {
  title: "About Calum McNeill",
  description: "How Calum went from one of the weakest in the room to marathons and HYROX, and what it’s like to train with him at Elation Fitness Training in Glasgow.",
  alternates: { canonical: "/about" },
};

const credentials = [
  { Icon: Award, name: "Level 2 Personal Training" },
  { Icon: Award, name: "Level 3 Personal Training" },
  { Icon: ShieldCheck, name: "Public Liability Insurance" },
  { Icon: HeartPulse, name: "First Aid Certificate" },
  { Icon: Timer, name: "Well over one year of personal training experience" },
  { Icon: Trophy, name: "Aspiring HYROX athlete" },
];

export default function About() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-blue text-white">
        <Lanes className="-z-10 text-white/10" />
        <div className="wrap grid items-end gap-10 pt-32 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-36">
          <div className="lg:pb-24">
            <h1 className="head h-xl">A little about me.</h1>
            <p className="lead mt-7 max-w-[44ch]">I actually got into training through a class at school called Sports Recreation. We would go into the gym and lift weights, and I remember being one of the weakest in the room.</p>
            <p className="head h-lg mt-8">I hated it.</p>
          </div>
          <div className="photo relative aspect-[4/5]"><Image src={patch} alt="Calum smiling and holding a HYROX Poznań patch" fill preload sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[100%_15%]" /></div>
        </div>
      </section>

      <section className="band" aria-label="Calum’s story">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
          <div className="photo relative aspect-[4/3]"><Image src={sled} alt="Calum pulling a weighted sled by rope as spectators watch" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover object-[0%_62%]" /></div>
          <div className="rise">
            <h2 className="head h-lg">So I started lifting.</h2>
            <p className="lead mt-6">When I was around 15 or 16, I started going to the gym and became obsessed with lifting weights. From 16 until around 18 or 19, that’s basically all I did with my spare time.</p>
          </div>
        </div>

        <div className="wrap py-20 lg:py-36">
          <p className="max-w-[24ch] text-[clamp(29px,4.6vw,70px)] font-bold leading-[1.08] tracking-[-.025em]">I’d become really strong, but realised I <span className="text-blue">couldn’t run for the length of myself!</span></p>
        </div>

        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5 lg:self-center">
            <h2 className="head h-lg">So I signed up for a half marathon.</h2>
            <p className="lead mt-6">That’s when I decided to sign up for the Edinburgh Half Marathon. It took me a while to fall in love with running, but now I couldn’t imagine my life without it.</p>
          </div>
          <figure className="lg:col-span-7">
            <div className="photo relative aspect-[4/5] lg:aspect-[7/8]"><Image src={race} alt="Calum running a race in the rain, wearing number 959" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover object-[50%_40%]" /></div>
            <figcaption className="mt-3 text-[15px] text-mute">Racing in Glasgow, 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="on-dark bg-navy text-white" aria-labelledby="endurance">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <LoopVideo src="/media/run-elation.mp4" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes="(min-width:1024px) 50vw, 100vw" className="relative aspect-[4/5] object-[50%_25%] lg:aspect-auto lg:min-h-[860px]" />
          <div className="flex flex-col justify-center px-[max(20px,4.5vw)] py-16 lg:py-24">
            <h2 id="endurance" className="head h-lg">Then I kept going.</h2>
            <p className="lead mt-7 max-w-[46ch]">The half marathon led me into running a full marathon and taking on multiple HYROX events. Now, I couldn’t imagine my life without endurance training.</p>
            <p className="lead mt-5 max-w-[46ch]">That journey completely changed how I view fitness, and it’s a big part of why I love helping other people discover what they’re capable of.</p>
          </div>
        </div>
      </section>

      <section className="band bg-paper" aria-labelledby="capable">
        <div className="wrap">
          <h2 id="capable" className="head text-[clamp(35px,7.2vw,116px)] text-blue">You’re capable of more than you think.</h2>
          <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12">
            <h3 className="head h-md lg:col-span-4">What it’s like to train with me</h3>
            <div className="lead space-y-5 lg:col-span-7 lg:col-start-6">
              <p>I like to make people realise what they are capable of, because usually people can do a lot more than they think.</p>
              <p>I’ve trained all kinds of people, from athletes to older people, younger adults and children, as well as people with additional needs. I’ve always been able to work with what’s best for each individual.</p>
              <p>That means building your confidence, developing consistency and working towards things you may have thought were beyond you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="credentials">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="credentials" className="head h-lg lg:col-span-5">Qualified and insured</h2>
          <ul className="border-t-2 border-ink lg:col-span-7">
            {credentials.map(({ Icon, name }) => (
              <li key={name} className="flex items-center gap-5 border-b border-rule py-5 text-[clamp(18px,1.6vw,22px)] font-semibold"><Icon size={28} strokeWidth={1.7} className="shrink-0 text-blue" aria-hidden />{name}</li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Let’s find out what you can do." />
    </>
  );
}
