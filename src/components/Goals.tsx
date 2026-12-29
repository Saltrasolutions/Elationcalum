import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import poster from "@/assets/run-elation.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import stride from "@/assets/stride.jpg";
import team from "@/assets/team.jpg";
import turf from "@/assets/turf.jpg";
import { LoopVideo } from "./LoopVideo";

/** Six coaching areas, each with its own picture, composition and type treatment. */
export function Goals() {
  return (
    <section aria-labelledby="goals" className="overflow-hidden bg-coal">
      <div className="wrap pb-14 pt-[clamp(84px,11vw,190px)] lg:pb-24">
        <h2 id="goals" className="display d-xl slide max-w-[6.6em]">What are you working towards?</h2>
      </div>

      {/* Strength: heavy, left-loaded, the type leaning on the rope. */}
      <article className="relative lg:pb-[9vw]">
        <div className="photo drift relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[56vw] lg:max-h-[1000px] lg:w-[76vw]">
          <Image src={sled} alt="Calum pulling a weighted sled by rope as spectators watch" fill sizes="(min-width:1024px) 76vw, 100vw" className="object-cover object-[0%_72%]" />
          <span className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-coal/80 to-transparent" />
        </div>
        <div className="wrap relative -mt-[13vw] lg:absolute lg:inset-x-0 lg:bottom-[2vw] lg:mt-0">
          <div className="lg:ml-auto lg:w-[62vw]">
            <h3 className="display"><span className="block text-[25vw] lg:text-[min(17.6vw,330px)] font-black !leading-[.78]">Strength</span> <span className="d-lg mt-[.16em] block">and muscle building</span></h3>
            <p className="lead mt-6 max-w-[36ch] text-mute">Build strength, develop muscle and improve overall fitness.</p>
          </div>
        </div>
      </article>

      {/* HYROX: the word at stadium scale, with the race in front of it. */}
      <article className="relative mt-24 bg-graphite pb-20 pt-16 lg:mt-32 lg:pb-[13vw] lg:pt-24">
        <div className="wrap relative">
          <h3 className="display">
            <span className="slide block whitespace-nowrap text-[min(37.6vw,670px)] font-black !leading-[.76] text-blue [--from:6vw]">HYROX</span>
            <span className="d-lg relative z-10 mt-[.5em] block max-w-[5em] max-lg:hidden">and sports performance</span>
          </h3>
          <p className="lead mt-6 max-w-[34ch] text-mute max-lg:hidden">Prepare for HYROX competitions and improve your athletic performance.</p>
          <div className="photo drift relative z-0 -mt-[7vw] ml-auto aspect-[4/5] w-[86%] lg:absolute lg:right-[4vw] lg:top-[min(20.5vw,370px)] lg:mt-0 lg:aspect-[5/4] lg:w-[51vw] lg:max-w-[900px]">
            <Image src={row} alt="Calum on the rowing machine at a HYROX event" fill sizes="(min-width:1024px) 51vw, 86vw" className="object-cover object-[30%_62%]" />
          </div>
          <div className="lg:hidden">
            <p className="display d-lg mt-7" aria-hidden="true">and sports performance</p><span className="sr-only">and sports performance</span>
            <p className="lead mt-5 max-w-[34ch] text-mute">Prepare for HYROX competitions and improve your athletic performance.</p>
          </div>
        </div>
      </article>

      {/* Running: full screen, moving, everything slanted forward. */}
      <article className="relative isolate flex min-h-[96svh] items-end">
        <LoopVideo name="run-elation" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes="100vw" className="absolute inset-0 -z-10 object-[50%_30%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-coal from-4% via-coal/45 via-45% to-transparent to-75%" />
        <div className="wrap grid items-end gap-x-10 gap-y-6 pb-14 lg:grid-cols-12 lg:pb-20">
          <h3 className="display italic lg:col-span-8"><span className="slide block text-[clamp(104px,24vw,450px)] !leading-[.76] [--from:-14vw]">Running</span> <span className="d-lg mt-[.2em] block">and endurance</span></h3>
          <p className="lead max-w-[36ch] lg:col-span-4 lg:pb-2">Build your running ability and prepare for marathons, half marathons and other endurance events.</p>
        </div>
      </article>

      {/* Fat loss and general fitness: a staggered pair. */}
      <div className="wrap grid gap-x-[5vw] gap-y-20 py-20 lg:grid-cols-12 lg:pb-36 lg:pt-36">
        <article className="lg:col-span-7">
          <LoopVideo name="stride" poster={stride} alt="Close-up of running shoes striking the treadmill" sizes="(min-width:1024px) 54vw, 100vw" className="relative aspect-[3/2] object-[50%_15%] max-lg:-mx-[max(22px,4vw)]" />
          <div className="mt-8 grid gap-x-10 gap-y-4 lg:grid-cols-[auto_1fr] lg:items-end">
            <h3 className="display text-[clamp(84px,11vw,210px)]">Fat loss</h3>
            <p className="lead max-w-[34ch] text-mute">Work towards your body composition goals with structured training and nutritional guidance.</p>
          </div>
        </article>
        <article className="flex flex-col lg:col-span-5 lg:pt-[13vw]">
          <h3 className="display d-xl font-light lg:text-[clamp(68px,9.4vw,180px)]">General fitness</h3>
          <p className="lead mt-6 max-w-[34ch] text-mute">Improve your health, confidence, fitness and everyday capabilities.</p>
          <div className="photo relative mt-9 aspect-[4/3] max-lg:-order-1 max-lg:-mx-[max(22px,4vw)] max-lg:mb-8 max-lg:mt-0"><Image src={team} alt="Calum with a group of seven people on the gym floor at Elation" fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover" /></div>
        </article>
      </div>

      {/* Individual coaching: an empty lane, waiting. */}
      <article className="relative isolate">
        <Image src={turf} alt="Empty turf lanes and a loaded sled at Elation" fill sizes="100vw" className="-z-10 object-cover object-[90%_100%] lg:object-[78%_100%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-coal to-transparent to-35%" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-coal/70 to-transparent to-60%" />
        <div className="wrap flex min-h-[86svh] flex-col items-start justify-between gap-12 pb-16 pt-24 lg:min-h-[52vw] lg:pb-24 lg:pt-32">
          <div><h3 className="display d-max max-w-[4.6em]">Individual coaching</h3><p className="lead mt-7 max-w-[34ch]">Training tailored to your own abilities, experience and goals.</p></div>
          <Link href="/coaching" className="btn btn-white">Explore coaching<ArrowRight size={19} aria-hidden /></Link>
        </div>
      </article>
    </section>
  );
}
