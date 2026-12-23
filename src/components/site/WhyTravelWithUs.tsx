import { useEffect, useRef, useState } from "react";

const REASONS = [
  {
    num: "01",
    title: "Stress-free planning",
    body: "We take the stays, transfers and timings, so you can pack and enjoy the journey.",
  },
  {
    num: "02",
    title: "Tailored to you",
    body: "No ready-made packages. Every itinerary is shaped around your pace, your people and the way you like to travel.",
  },
  {
    num: "03",
    title: "Unforgettable days",
    body: "Quiet expertise and lived moments — the table, the walk, the view you would not find alone.",
  },
] as const;

const SLIDE_MS = 4500;

export function WhyTravelWithUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [beatProgress, setBeatProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio > 0.35),
      { threshold: [0.35, 0.6] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || !inView) return;

    let frame = 0;
    const started = performance.now();

    const tick = (now: number) => {
      const elapsed = now - started;
      const next = Math.min(1, elapsed / SLIDE_MS);
      setBeatProgress(next);
      if (next >= 1) {
        setActive((current) => (current + 1) % REASONS.length);
        setBeatProgress(0);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [active, inView, paused, reducedMotion]);

  const fill = reducedMotion
    ? 100
    : ((active + beatProgress) / REASONS.length) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] overflow-hidden bg-ink"
      aria-label="Why travel with Endless Trips"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <img
        src="/places/italy/lake-como.jpg"
        alt="Lake Como from above, with mountains falling into the water"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[1] h-[26vh] bg-gradient-to-b from-cream via-cream/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/50 to-black/10"
      />

      <div className="relative z-[2] mx-auto flex min-h-[100dvh] w-full max-w-[1280px] flex-col justify-center px-6 pb-8 pt-28 md:px-10 md:pt-32">
        <h2 className="mx-auto max-w-3xl text-center font-serif text-[2rem] font-light leading-[1.15] tracking-tight text-cream text-balance [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] md:text-5xl lg:text-[3.15rem]">
          Why travel with Endless Trips?
        </h2>

        <div className="relative mt-16 min-h-[12rem] md:mt-20 md:min-h-[12.5rem]">
          <div
            className={
              reducedMotion
                ? "grid gap-10 md:grid-cols-3 md:gap-8"
                : "relative md:grid md:grid-cols-3 md:gap-8"
            }
          >
            {REASONS.map((reason, index) => {
              const visible = reducedMotion || index === active;
              return (
                <article
                  key={reason.num}
                  className={
                    reducedMotion
                      ? "text-center md:px-3"
                      : "absolute inset-x-0 top-0 text-center transition-opacity duration-500 md:static md:px-3"
                  }
                  style={{
                    opacity: visible ? 1 : 0,
                    visibility: visible ? "visible" : "hidden",
                  }}
                  aria-hidden={!visible}
                >
                  <h3 className="font-serif text-[0.95rem] font-normal uppercase tracking-[0.22em] text-cream [text-shadow:0_1px_16px_rgba(0,0,0,0.4)] md:text-base">
                    {reason.title}
                  </h3>
                  <p className="mx-auto mt-4 max-w-sm text-base leading-7 text-cream/90 [text-shadow:0_1px_16px_rgba(0,0,0,0.4)] md:text-[1.05rem] md:leading-8">
                    {reason.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[2] mx-auto w-full max-w-[1400px] px-6 pb-20 pr-20 md:px-12 md:pb-12 md:pr-12">
        <div className="mb-4 grid grid-cols-3">
          {REASONS.map((reason, index) => (
            <button
              key={reason.num}
              type="button"
              onClick={() => {
                setActive(index);
                setBeatProgress(0);
              }}
              className={`text-center font-serif text-xs tracking-[0.28em] transition ${
                reducedMotion || index === active
                  ? "text-cream"
                  : "text-cream/45 hover:text-cream/80"
              }`}
              aria-label={`Show reason ${reason.num}`}
              aria-current={index === active ? "true" : undefined}
            >
              {reason.num}
            </button>
          ))}
        </div>
        <div
          className="relative h-[9px] overflow-hidden border-y border-cream/80"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(fill)}
          aria-label="Why travel with us progress"
        >
          <div
            className="absolute inset-y-0 left-0 bg-cream"
            style={{ width: `${fill}%` }}
          />
        </div>
      </div>
    </section>
  );
}
