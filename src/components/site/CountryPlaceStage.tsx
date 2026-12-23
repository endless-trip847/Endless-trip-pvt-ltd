import { useEffect, useState } from "react";
import type { CountryPlaceView } from "@/data/country-page";

type CountryPlaceStageProps = {
  places: CountryPlaceView[];
  notes: Record<string, string>;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
};

export function CountryPlaceStage({
  places,
  notes,
  activeIndex,
  onActiveIndexChange,
}: CountryPlaceStageProps) {
  const place = places[activeIndex] ?? places[0];
  const slides = place?.slides ?? [];
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
  }, [activeIndex]);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, slides.length, activeIndex]);

  if (!place) return null;

  return (
    <section
      id="place-stage"
      className="relative min-h-[88vh] overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <img
          key={`${place.slug}-${slide.src}`}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            index === slideIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/62 to-black/28" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-[1400px] flex-col justify-end px-6 pb-28 pt-28 md:px-10 md:pb-32">
        <div className="mb-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {places.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => onActiveIndexChange(index)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                  selected
                    ? "bg-cream text-ink"
                    : "bg-black/35 text-cream hover:bg-black/50"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <p className="text-xs uppercase tracking-[0.18em] text-brass-light [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
          {String(activeIndex + 1).padStart(2, "0")}
        </p>
        <h2 className="mt-3 font-serif text-4xl font-light text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] md:text-6xl">
          {place.name}
        </h2>
        <p className="mt-3 max-w-xl font-serif text-xl font-normal leading-8 text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] md:text-2xl">
          {notes[place.name] || place.description}
        </p>

        {slides.length > 1 ? (
          <div className="mt-8 flex items-center gap-3">
            <p className="text-xs tracking-[0.18em] text-cream/80">
              {String(slideIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </p>
            <div className="flex gap-1.5">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.src}-dot`}
                  type="button"
                  aria-label={`Show ${place.name} photograph ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    index === slideIndex ? "w-8 bg-cream" : "w-2.5 bg-cream/40"
                  }`}
                  onClick={() => setSlideIndex(index)}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
