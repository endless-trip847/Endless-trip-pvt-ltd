import { useEffect, useState } from "react";
import type { PlaceGuide } from "@/data/place-guides";

type CountryMapProps = {
  countryName: string;
  mapSrc: string;
  places: PlaceGuide[];
  notes: Record<string, string>;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
};

function spreadPins(places: PlaceGuide[]) {
  const placed = places.map((place) => ({ ...place, px: place.x, py: place.y }));
  const minDist = 7.4;
  for (let iter = 0; iter < 48; iter += 1) {
    for (let i = 0; i < placed.length; i += 1) {
      for (let j = i + 1; j < placed.length; j += 1) {
        let dx = placed[j].px - placed[i].px;
        let dy = placed[j].py - placed[i].py;
        let dist = Math.hypot(dx, dy);
        if (dist < 0.01) {
          dx = 0.8;
          dy = 0.6;
          dist = 1;
        }
        if (dist >= minDist) continue;
        const push = (minDist - dist) / 2;
        const ux = dx / dist;
        const uy = dy / dist;
        placed[i].px = Math.min(94, Math.max(6, placed[i].px - ux * push));
        placed[i].py = Math.min(94, Math.max(6, placed[i].py - uy * push));
        placed[j].px = Math.min(94, Math.max(6, placed[j].px + ux * push));
        placed[j].py = Math.min(94, Math.max(6, placed[j].py + uy * push));
      }
    }
  }
  return placed;
}

function scrollToPlaceStage() {
  const target = document.getElementById("place-stage");
  if (!target) return;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: 90, duration: 1.15 });
    return;
  }
  const top = target.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top, behavior: "smooth" });
}

export function CountryMap({
  countryName,
  mapSrc,
  places,
  notes,
  activeIndex,
  onActiveIndexChange,
}: CountryMapProps) {
  const [previewIndex, setPreviewIndex] = useState(activeIndex);
  const selected = places[previewIndex] ?? places[0];

  useEffect(() => {
    setPreviewIndex(activeIndex);
  }, [activeIndex]);
  const pins = spreadPins(places);

  function previewPlace(index: number) {
    setPreviewIndex(index);
  }

  function goToPlace(index: number) {
    setPreviewIndex(index);
    onActiveIndexChange(index);
    scrollToPlaceStage();
  }

  return (
    <section className="relative mt-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm tracking-wide text-muted-foreground">Map</p>
          <h2 className="mt-3 font-serif text-3xl font-light text-ink md:text-5xl">
            {countryName}
          </h2>
        </div>
      </div>

      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
        <figure className="relative flex items-center overflow-hidden rounded-[1.6rem] bg-sand/60 p-3 shadow-luxe lg:col-span-7">
          <div className="relative w-full">
            <img
              src={mapSrc}
              alt={`Map of ${countryName}`}
              className="h-auto w-full"
            />
            {pins.map((place, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={place.slug}
                  type="button"
                  aria-label={`${index + 1}. ${place.name}`}
                  aria-pressed={isActive}
                  className={`absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-medium shadow-soft transition duration-300 ${
                    isActive
                      ? "z-10 scale-125 bg-brass text-ink"
                      : "bg-teal text-cream hover:scale-110 hover:bg-teal-deep"
                  }`}
                  style={{ left: `${place.px}%`, top: `${place.py}%` }}
                  onMouseEnter={() => previewPlace(index)}
                  onFocus={() => previewPlace(index)}
                  onClick={() => goToPlace(index)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </figure>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {selected ? (
            <button
              type="button"
              className="overflow-hidden rounded-[1.4rem] bg-ivory text-left shadow-luxe transition duration-300 hover:-translate-y-0.5"
              onClick={() => goToPlace(activeIndex)}
            >
              <img
                src={selected.lifeImage || selected.image}
                alt={selected.imageAlt}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="px-5 py-4">
                <p className="text-xs uppercase tracking-[0.16em] text-brass">
                  {String(previewIndex + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 font-serif text-2xl font-light text-ink">{selected.name}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {notes[selected.name] || selected.description}
                </p>
              </div>
            </button>
          ) : null}

          <ol className="space-y-2">
            {places.map((place, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={place.slug}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition duration-300 ${
                      isActive
                        ? "border-teal/30 bg-ivory shadow-soft"
                        : "border-transparent bg-transparent hover:border-border hover:bg-ivory/70"
                    }`}
                    onMouseEnter={() => previewPlace(index)}
                    onFocus={() => previewPlace(index)}
                    onClick={() => goToPlace(index)}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-medium ${
                        isActive ? "bg-brass text-ink" : "bg-teal text-cream"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <img
                      src={place.lifeImage || place.image}
                      alt=""
                      className="h-11 w-14 shrink-0 rounded-lg object-cover"
                    />
                    <span className="font-serif text-xl font-light text-ink">{place.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
