const LINES = [
  {
    text: "Travel as the meaning of life  ·  Know yourself through the journey  ·  Open your mind to the world  ·  ",
    italic: false,
    reverse: false,
  },
  {
    text: "Every trip is a conversation with place  ·  Slow travel, lasting impressions  ·  Designed around how you explore  ·  ",
    italic: true,
    reverse: true,
  },
  {
    text: "Let curiosity lead the itinerary  ·  The best journeys are felt, not followed  ·  Europe, unhurried  ·  ",
    italic: false,
    reverse: false,
  },
] as const;

export function TextMarquee() {
  return (
    <section
      className="overflow-hidden border-y border-border/40 bg-sand py-16 md:py-24"
      aria-label="Inspiration"
    >
      <div className="flex flex-col gap-3 md:gap-5">
        {LINES.map((line, i) => (
          <div key={i} className="overflow-hidden" aria-hidden="true">
            <div
              className={`flex w-max whitespace-nowrap ${
                line.reverse ? "marquee-reverse" : "marquee"
              } text-4xl leading-[1.15] tracking-tight text-ink md:text-6xl ${
                line.italic ? "font-serif italic" : "font-serif font-light"
              }`}
            >
              <span className="inline-block pr-8">{line.text}</span>
              <span className="inline-block pr-8">{line.text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
