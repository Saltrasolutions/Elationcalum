const pillars = [
  ["Strength", "Get stronger than you were.", "lg:ml-0"],
  ["Endurance", "Keep going for longer.", "ml-[3vw] lg:ml-[5vw]"],
  ["Performance", "Train for the event.", "ml-[6vw] lg:ml-[10vw]"],
  ["Confidence", "See what you can do.", "ml-[9vw] lg:ml-[15vw]"],
];

/** Each word steps further forward than the last: progress, drawn with type. */
export function Pillars() {
  return (
    <section id="pillars" aria-label="Coaching philosophy" className="overflow-hidden bg-graphite">
      <ol>
        {pillars.map(([word, text, step], i) => (
          <li key={word} className="pillar">
            <div className="wrap relative py-7 lg:py-[1.7vw]">
              <div className={step}>
                <div className="flex items-start gap-3 lg:gap-6">
                  <span className="pt-1 font-medium tabular-nums text-electric lg:w-10 lg:text-xl" aria-hidden="true">0{i + 1}</span>
                  <h2 className="display word text-[16.6vw] lg:text-[min(12.4vw,240px)] !leading-[.8]">{word}</h2>
                </div>
                <p className="mt-4 pl-8 text-mute transition-colors duration-500 lg:hidden">{text}</p>
              </div>
              <p className="lead absolute bottom-[1.9vw] right-[4vw] text-mute transition-colors duration-500 max-lg:hidden">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
