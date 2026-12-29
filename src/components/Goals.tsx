import Image from "next/image";
import poster from "@/assets/run-elation.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import { LoopVideo } from "./LoopVideo";

const goals = [
  ["Strength and muscle building", "Build strength, develop muscle and improve overall fitness."],
  ["HYROX and sports performance", "Prepare for HYROX competitions and improve your athletic performance."],
  ["Running and endurance", "Build your running ability and prepare for marathons, half marathons and other endurance events."],
  ["Fat loss", "Work towards your body composition goals with structured training and nutritional guidance."],
  ["General fitness", "Improve your health, confidence, fitness and everyday capabilities."],
  ["Individual coaching", "Training tailored to your own abilities, experience and goals."],
];

/** The pictures set the scene as one collage; all six goals then get exactly the same treatment. */
export function Goals() {
  return (
    <section className="pt-[clamp(80px,10vw,168px)]" aria-labelledby="goals">
      <div className="wrap"><h2 id="goals" className="title t-lg max-w-[16ch]">What are you working towards?</h2></div>
      <div className="mt-10 grid grid-cols-2 gap-1.5 lg:mt-16 lg:h-[min(46vw,780px)] lg:grid-cols-[2fr_1fr_1fr] lg:gap-2">
        <div className="photo relative col-span-2 aspect-[5/4] lg:col-span-1 lg:aspect-auto">
          <Image src={sled} alt="Calum pulling a weighted sled by rope as spectators watch" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[0%_64%]" />
        </div>
        <div className="photo relative aspect-[3/4] lg:aspect-auto">
          <Image src={row} alt="Calum on the rowing machine at a HYROX event" fill sizes="(min-width:1024px) 40vw, 60vw" className="object-cover object-[6%_50%]" />
        </div>
        <LoopVideo name="run-elation" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes="(min-width:1024px) 25vw, 50vw" className="relative aspect-[3/4] object-[40%_30%] lg:aspect-auto" />
      </div>
      <ul className="wrap grid pb-[clamp(56px,6vw,96px)] pt-9 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3 lg:gap-x-12 lg:pt-16">
        {goals.map(([name, text]) => (
          <li key={name} className="border-t border-rule py-6 lg:pb-14 lg:pt-7">
            <h3 className="title t-md">{name}</h3>
            <p className="mt-2 max-w-[42ch] text-mute lg:mt-3">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
