import Image from "next/image";
import poster from "@/assets/run-elation.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import { LoopVideo } from "./LoopVideo";

const more = [
  ["Fat loss", "Work towards your body composition goals with structured training and nutritional guidance."],
  ["General fitness", "Improve your health, confidence, fitness and everyday capabilities."],
  ["Individual coaching", "Training tailored to your own abilities, experience and goals."],
];
const sizes = "(min-width:768px) 32vw, 100vw";
const frame = "photo relative aspect-[4/5] max-md:-mx-[max(22px,5vw)] max-md:aspect-square";
const Words = ({ name, text }: { name: string; text: string }) => (
  <><h3 className="title t-md mt-5 lg:mt-7">{name}</h3><p className="mt-2 max-w-[42ch] text-mute">{text}</p></>
);

export function Goals() {
  return (
    <section className="band" aria-labelledby="goals">
      <div className="wrap">
        <h2 id="goals" className="title t-lg mb-10 max-w-[16ch] lg:mb-16">What are you working towards?</h2>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3 lg:gap-x-8">
          <li>
            <div className={frame}><Image src={sled} alt="Calum pulling a weighted sled by rope as spectators watch" fill sizes={sizes} className="object-cover object-[0%_70%]" /></div>
            <Words name="Strength and muscle building" text="Build strength, develop muscle and improve overall fitness." />
          </li>
          <li>
            <div className={frame}><Image src={row} alt="Calum on the rowing machine at a HYROX event" fill sizes={sizes} className="object-cover object-[10%_60%]" /></div>
            <Words name="HYROX and sports performance" text="Prepare for HYROX competitions and improve your athletic performance." />
          </li>
          <li>
            <div className={frame}><LoopVideo name="run-elation" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes={sizes} className="absolute inset-0 object-[50%_24%]" /></div>
            <Words name="Running and endurance" text="Build your running ability and prepare for marathons, half marathons and other endurance events." />
          </li>
        </ul>
        <ul className="mt-14 grid gap-x-6 md:grid-cols-3 lg:mt-20 lg:gap-x-8">
          {more.map(([name, text]) => <li key={name} className="border-t border-rule pb-8 pt-1 last:pb-0"><Words name={name} text={text} /></li>)}
        </ul>
      </div>
    </section>
  );
}
