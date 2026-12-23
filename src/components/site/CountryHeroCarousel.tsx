import { useEffect, useState, type ReactNode } from "react";
import type { Slide } from "@/data/country-page";

export type HeroSlide = Slide;

type CountryHeroCarouselProps = {
  slides: HeroSlide[];
  children: ReactNode;
};

export function CountryHeroCarousel({ slides, children }: CountryHeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 2400);
    return () => window.clearInterval(id);
  }, [count, paused]);

  return (
    <header
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[72vh] min-h-[520px] overflow-hidden md:h-[82vh]">
        {slides.map((slide, slideIndex) => (
          <img
            key={`${slide.src}-${slideIndex}`}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1100ms] ease-out ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
            fetchPriority={slideIndex === 0 ? "high" : "low"}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/78 via-teal-deep/18 to-teal-deep/10" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-teal-deep/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-cream via-cream/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:px-12 md:pb-20">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="text-cream">{children}</div>
            {count > 1 ? (
              <div className="flex items-center gap-3 pb-1">
                <p className="text-xs tracking-[0.18em] text-cream/70">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </p>
                <div className="flex gap-1.5" role="tablist" aria-label="Country photographs">
                  {slides.map((slide, slideIndex) => (
                    <button
                      key={`${slide.src}-dot-${slideIndex}`}
                      type="button"
                      role="tab"
                      aria-selected={slideIndex === index}
                      aria-label={`Show photograph ${slideIndex + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        slideIndex === index ? "w-8 bg-cream" : "w-2.5 bg-cream/40 hover:bg-cream/70"
                      }`}
                      onClick={() => setIndex(slideIndex)}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
