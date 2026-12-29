import type { Metadata } from "next";
import Image from "next/image";
import team from "@/assets/team.jpg";
import patch from "@/assets/patch.jpg";
import race from "@/assets/race.jpg";
import { Closing } from "@/components/Closing";

export const metadata: Metadata = {
  title: "About Calum McNeill",
  description: "How Calum went from one of the weakest in the room to marathons and HYROX, and what it’s like to train with him at Elation Fitness Training in Glasgow.",
  alternates: { canonical: "/about" },
};

const credentials = ["Level 2 Personal Training", "Level 3 Personal Training", "Public Liability Insurance", "First Aid Certificate", "Well over one year of personal training experience", "Aspiring HYROX athlete"];

export default function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-coal lg:min-h-svh">
        <div className="relative -z-10 h-[78svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58vw]">
          <Image src={patch} alt="Calum smiling and holding a HYROX Poznań patch" fill preload sizes="(min-width:1024px) 58vw, 100vw" className="object-cover object-[100%_24%] lg:object-[100%_22%]" />
          <div className="absolute inset-0 bg-linear-to-t from-coal to-transparent to-45% lg:hidden" />
          <div className="absolute inset-0 bg-linear-to-r from-coal from-8% via-coal/70 via-34% to-transparent to-62% max-lg:hidden" />
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-coal/80 to-transparent" />
        </div>
        <div className="wrap -mt-[25vw] flex flex-col justify-end pb-16 lg:mt-0 lg:min-h-svh lg:pb-16 lg:pt-32">
          <h1 className="display text-[min(27vw,190px)] lg:text-[min(17vw,31svh,310px)]"><span className="line"><span>A little</span></span>{" "}<span className="line"><span>about me.</span></span></h1>
          <p className="lead hero-in mt-7 max-w-[44ch] lg:mt-10">I actually got into training through a class at school called Sports Recreation. We would go into the gym and lift weights, and I remember being one of the weakest in the room.</p>
        </div>
      </section>

      <section aria-label="Calum’s story" className="overflow-hidden">
        <div className="bg-graphite">
          <div className="wrap py-[clamp(72px,9vw,160px)]">
            <p className="display slide whitespace-nowrap text-[min(25vw,440px)] font-black !leading-[.76] text-blue">I hated it.</p>
            <div className="mt-14 grid gap-x-[5vw] gap-y-5 lg:mt-24 lg:grid-cols-12 lg:items-end">
              <h2 className="display d-xl lg:col-span-7">So I started lifting.</h2>
              <p className="lead lg:col-span-5">When I was around 15 or 16, I started going to the gym and became obsessed with lifting weights. From 16 until around 18 or 19, that’s basically all I did with my spare time.</p>
            </div>
          </div>
        </div>

        <div className="relative bg-coal pb-20 lg:pb-36">
          <div className="grid lg:grid-cols-12">
            <figure className="lg:col-span-7">
              <div className="photo drift relative aspect-[4/5] lg:aspect-[7/8]"><Image src={race} alt="Calum running a race in the rain, wearing number 959" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover object-[50%_38%]" /></div>
              <figcaption className="mt-3 px-[max(22px,4vw)] text-[15px] text-mute">Racing in Glasgow, 2026</figcaption>
            </figure>
            <div className="relative z-10 px-[max(22px,4vw)] pt-14 lg:col-span-5 lg:pl-0 lg:pt-[9vw]">
              <p className="display d-xl italic lg:-ml-[11vw] lg:text-[clamp(68px,9vw,172px)]">I’d become really strong, but realised I couldn’t run for the length of myself!</p>
              <div className="lg:pl-[4vw]">
                <h2 className="display d-md mt-14 text-electric lg:mt-20">So I signed up for a half marathon.</h2>
                <p className="lead mt-5">That’s when I decided to sign up for the Edinburgh Half Marathon. It took me a while to fall in love with running, but now I couldn’t imagine my life without it.</p>
              </div>
            </div>
          </div>
          <div className="wrap mt-20 grid gap-x-[5vw] gap-y-8 lg:mt-32 lg:grid-cols-12 lg:items-end">
            <h2 className="display slide text-[min(26vw,330px)] lg:col-span-7 lg:text-[min(17vw,310px)]">Then I kept going.</h2>
            <div className="lead space-y-5 lg:col-span-5">
              <p>The half marathon led me into running a full marathon and taking on multiple HYROX events. Now, I couldn’t imagine my life without endurance training.</p>
              <p>That journey completely changed how I view fitness, and it’s a big part of why I love helping other people discover what they’re capable of.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-blue pt-[clamp(72px,9vw,160px)]" aria-labelledby="capable">
        <div className="wrap"><h2 id="capable" className="display slide text-[clamp(82px,15.4vw,290px)]">You’re capable of more than you think.</h2></div>
        <div className="mt-14 lg:mt-20 lg:grid lg:grid-cols-12 lg:items-end">
          <div className="photo relative aspect-[4/3] lg:order-2 lg:col-span-7"><Image src={team} alt="Calum with a group of seven people on the gym floor at Elation" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" /></div>
          <div className="lead space-y-5 px-[max(22px,4vw)] py-14 lg:col-span-5 lg:py-20">
            <h3 className="display d-lg mb-8">What it’s like to train with me</h3>
            <p>I like to make people realise what they are capable of, because usually people can do a lot more than they think.</p>
            <p>I’ve trained all kinds of people, from athletes to older people, younger adults and children, as well as people with additional needs. I’ve always been able to work with what’s best for each individual.</p>
            <p>That means building your confidence, developing consistency and working towards things you may have thought were beyond you.</p>
          </div>
        </div>
      </section>

      <section className="light bg-pale py-[clamp(72px,9vw,160px)] text-coal" aria-labelledby="credentials">
        <div className="wrap">
          <h2 id="credentials" className="lead font-semibold text-blue">Qualified and insured</h2>
          <ul className="mt-6">
            {credentials.map((name) => <li key={name} className="display rise border-t border-coal/25 py-[.3em] text-[clamp(42px,6vw,112px)] !leading-[.88] last:border-b">{name}</li>)}
          </ul>
        </div>
      </section>
      <Closing title="Let’s find out what you can do." />
    </>
  );
}
