"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import group from "@/assets/group.jpg";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import stride from "@/assets/stride.jpg";
import patch from "@/assets/patch.jpg";

const goals: { name: string; text: string; img: StaticImageData; at: string }[] = [
  { name: "Strength & muscle building", text: "Build strength, develop muscle and improve overall fitness.", img: sled, at: "0% 60%" },
  { name: "Fat loss", text: "Work towards your body composition goals with structured training and nutritional guidance.", img: stride, at: "50% 20%" },
  { name: "HYROX & sports performance", text: "Prepare for HYROX competitions and improve your athletic performance.", img: row, at: "15% 50%" },
  { name: "Running & endurance", text: "Build your running ability and prepare for marathons, half marathons and other endurance events.", img: race, at: "50% 30%" },
  { name: "General fitness", text: "Improve your health, confidence, fitness and everyday capabilities.", img: group, at: "50% 55%" },
  { name: "Individual coaching", text: "Training tailored to your own abilities, experience and goals.", img: patch, at: "85% 20%" },
];

export function GoalPicker() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div aria-hidden="true" className="relative aspect-[4/5] overflow-hidden bg-navy max-lg:hidden lg:sticky lg:top-28 lg:self-start">
        {goals.map((g, i) => (
          <Image key={g.name} src={g.img} alt="" fill sizes="(min-width:1024px) 38vw, 1px" style={{ objectPosition: g.at }}
            className={`object-cover transition-[opacity,transform] duration-700 ease-out ${i === on ? "opacity-100" : "scale-105 opacity-0"}`} />
        ))}
      </div>
      <ul className="border-t-2 border-ink">
        {goals.map((g, i) => (
          <li key={g.name} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
            className={`grid grid-cols-[minmax(0,1fr)_84px] items-start gap-x-5 border-b border-rule py-7 transition-colors duration-300 lg:grid-cols-1 lg:py-8 ${i === on ? "lg:text-blue" : ""}`}>
            <div>
              <h3 className="head h-md">{g.name}</h3>
              <p className="mt-3 max-w-[54ch] text-mute">{g.text}</p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden lg:hidden"><Image src={g.img} alt="" fill sizes="84px" className="object-cover" style={{ objectPosition: g.at }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
