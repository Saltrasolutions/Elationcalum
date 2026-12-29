import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import poster from "@/assets/run-side.jpg";
import { instagramUrl, site } from "@/content/site";
import { LoopVideo } from "./LoopVideo";

const pics = {
  row: { img: row, alt: "Calum on the rowing machine at a HYROX event", at: "18% 46%" },
  race: { img: race, alt: "Calum running a race in Glasgow, wearing number 959", at: "50% 30%" },
  sled: { img: sled, alt: "Calum pulling a weighted sled by rope as spectators watch", at: "8% 50%" },
};
function Pic({ k, className }: { k: keyof typeof pics; className: string }) {
  const p = pics[k];
  return <div className={`photo relative ${className}`}><Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: p.at }} /></div>;
}

/** Calum's own training and race-day media, linked to Instagram. */
export function Moments() {
  return (
    <section className="band" aria-labelledby="moments">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-16">
          <h2 id="moments" className="title t-lg max-w-[18ch]">I do the work too.</h2>
          {instagramUrl && <a className="link" href={instagramUrl} target="_blank" rel="noopener noreferrer">Follow @{site.instagram} on Instagram<ArrowUpRight size={18} strokeWidth={1.7} aria-hidden /></a>}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-6">
          <Pic k="row" className="col-span-2 aspect-[5/4] lg:col-span-7 lg:aspect-auto lg:h-[620px]" />
          <LoopVideo name="run-side" poster={poster} alt="Calum running on a treadmill beside a training partner" sizes="(min-width:1024px) 40vw, 50vw" className="relative aspect-[3/4] object-[50%_30%] lg:col-span-5 lg:aspect-auto lg:h-[620px]" />
          <Pic k="race" className="aspect-[3/4] lg:col-span-5 lg:aspect-auto lg:h-[620px]" />
          <Pic k="sled" className="col-span-2 aspect-[5/4] lg:col-span-7 lg:aspect-auto lg:h-[620px]" />
        </div>
      </div>
    </section>
  );
}
