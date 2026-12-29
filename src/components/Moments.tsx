import Image from "next/image";
import race from "@/assets/race.jpg";
import row from "@/assets/row.jpg";
import sled from "@/assets/sled.jpg";
import poster from "@/assets/run-elation.jpg";
import { instagramUrl, site } from "@/content/site";
import { LoopVideo } from "./LoopVideo";

/** Calum's own training and race-day media. Gains the Instagram link once site.instagram is set. */
export function Moments() {
  const pics = [
    { img: row, alt: "Calum on the rowing machine at a HYROX event", at: "20% 46%", c: "lg:col-span-5 lg:row-span-1" },
    { img: race, alt: "Calum running a race in Glasgow, wearing number 959", at: "50% 30%", c: "lg:col-span-3" },
    { img: sled, alt: "Calum pulling a weighted sled by rope as spectators watch", at: "10% 49%", c: "col-span-2 !aspect-[4/3] lg:!col-span-8" },
  ];
  return (
    <section className="band" aria-labelledby="moments">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <h2 id="moments" className="head h-lg max-w-[14ch]">I do the work too.</h2>
          {instagramUrl
            ? <a className="btn btn-blue" href={instagramUrl} target="_blank" rel="noopener noreferrer">Follow @{site.instagram}</a>
            : <p className="lead max-w-[36ch] text-mute">Strength, running and HYROX, from the gym floor to race day.</p>}
        </div>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-12 lg:grid-rows-[380px_380px] lg:gap-4">
          <LoopVideo src="/media/run-elation.mp4" poster={poster} alt="Calum running on a treadmill at Elation Fitness Training" sizes="(min-width:1024px) 33vw, 100vw"
            className="relative col-span-2 aspect-[4/5] object-[40%_30%] lg:col-span-4 lg:row-span-2 lg:aspect-auto" />
          {pics.map((p) => (
            <div key={p.alt} className={`photo relative aspect-[4/5] lg:!aspect-auto ${p.c}`}>
              <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: p.at }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
