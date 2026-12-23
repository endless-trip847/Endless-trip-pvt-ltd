import { useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/components/site/CountryHeroCarousel";

type CountryGalleryStripProps = {
  slides: HeroSlide[];
};

export function CountryGalleryStrip({ slides }: CountryGalleryStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const loop = slides.length > 1 ? [...slides, ...slides] : slides;

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || slides.length < 2) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      if (!paused) {
        scroller.scrollLeft += delta * 0.045;
        const loopWidth = scroller.scrollWidth / 2;
        if (loopWidth > 0 && scroller.scrollLeft >= loopWidth) {
          scroller.scrollLeft -= loopWidth;
        }
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [paused, slides.length]);

  return (
    <section className="relative mt-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream to-transparent md:w-24" />
      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto px-6 pb-4 md:gap-5 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {loop.map((slide, index) => (
          <figure
            key={`${slide.src}-strip-${index}`}
            className={`relative shrink-0 overflow-hidden rounded-[1.4rem] bg-sand shadow-soft ${
              index % 3 === 0 ? "h-64 w-[78vw] md:h-80 md:w-[28rem]" : "h-64 w-[62vw] md:h-80 md:w-[20rem]"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
