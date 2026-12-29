"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import group from "@/assets/group.jpg";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import side from "@/assets/run-side.jpg";
import patch from "@/assets/patch.jpg";

const goals: { name: string; text: string; img: StaticImageData; at: string }[] = [
  { name: "Strength and muscle building", text: "Build strength, develop muscle and improve overall fitness.", img: sled, at: "0% 60%" },
  { name: "Fat loss", text: "Work towards your body composition goals with structured training and nutritional guidance.", img: side, at: "60% 25%" },
  { name: "HYROX and sports performance", text: "Prepare for HYROX competitions and improve your athletic performance.", img: row, at: "15% 50%" },
  { name: "Running and endurance", text: "Build your running ability and prepare for marathons, half marathons and other endurance events.", img: race, at: "50% 30%" },
  { name: "General fitness", text: "Improve your health, confidence, fitness and everyday capabilities.", img: group, at: "50% 55%" },
  { name: "Individual coaching", text: "Training tailored to your own abilities, experience and goals.", img: patch, at: "85% 20%" },
];

export function GoalPicker() {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[7vw]">
      <div aria-hidden="true" className="relative aspect-[4/5] overflow-hidden bg-navy max-lg:hidden">
        {goals.map((g, i) => (
          <Image key={g.name} src={g.img} alt="" fill sizes="(min-width:1024px) 38vw, 1px" style={{ objectPosition: g.at }}
            className={`object-cover transition-opacity duration-700 ease-out ${i === on ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <ul className="flex flex-col justify-between border-t border-rule">
        {goals.map((g, i) => (
          <li key={g.name} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
            className="grid flex-1 grid-cols-[minmax(0,1fr)_88px] items-center gap-x-6 border-b border-rule py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-10">
            <div className="contents max-lg:block">
              <h3 className={`title t-md transition-colors duration-300 ${i === on ? "lg:text-blue" : ""}`}>{g.name}</h3>
              <p className="text-mute max-lg:mt-2">{g.text}</p>
            </div>
            <div className="relative aspect-square overflow-hidden lg:hidden"><Image src={g.img} alt="" fill sizes="88px" className="object-cover" style={{ objectPosition: g.at }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
