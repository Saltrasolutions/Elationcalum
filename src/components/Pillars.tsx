const pillars = [
  ["Strength", "Get stronger than you were."],
  ["Endurance", "Keep going for longer."],
  ["Performance", "Train for the event."],
  ["Confidence", "Believe in what you can do."],
];

export function Pillars() {
  return (
    <section id="pillars" aria-label="Coaching philosophy" className="overflow-hidden bg-graphite">
      <ol>
        {pillars.map(([word, text], i) => (
          <li key={word} className="pillar">
            <div className="wrap grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-3 py-7 lg:grid-cols-[62vw_1fr_auto] lg:items-end lg:gap-x-0 lg:py-[1.7vw]">
              <h2 className="display word text-[16.4vw] !leading-[.8] lg:text-[min(12.4vw,240px)]">{word}</h2>
              <p className="lead text-mute transition-colors duration-500 max-lg:order-3 max-lg:col-span-2">{text}</p>
              <span className="font-medium tabular-nums text-electric transition-colors duration-500 lg:self-start lg:text-xl" aria-hidden="true">0{i + 1}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
