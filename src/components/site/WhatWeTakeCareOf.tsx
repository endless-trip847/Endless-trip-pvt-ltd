import { useEffect, useRef, useState } from "react";

const CARES = [
  {
    title: "Flights",
    body: "The air journey, timed to the days you want on the ground.",
  },
  {
    title: "Hotels",
    body: "Stays chosen for the place, the pace, and the people travelling.",
  },
  {
    title: "On-ground travel",
    body: "Cars, trains, boats, and the transfers that join one day to the next.",
  },
  {
    title: "Visa",
    body: "The visa file, the papers, and the timing before you travel.",
  },
  {
    title: "Special arrangements",
    body: "Meals, celebrations, and the particular requests that make the trip yours.",
  },
] as const;

const CYCLE_MS = 2800;

type MotionState = "static" | "pending" | "in";

export function WhatWeTakeCareOf() {
  const sectionRef = useRef<HTMLElement>(null);
  const [motion, setMotion] = useState<MotionState>("static");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState<number | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      setMotion("static");
      return;
    }

    const rect = section.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.82 && rect.bottom > 80;
    setMotion(alreadyVisible ? "in" : "pending");
    setInView(alreadyVisible);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.18;
        setInView(visible);
        if (visible) setMotion("in");
      },
      { threshold: [0.18, 0.4] }
    );
    observer.observe(section);

    const onMotionChange = () => {
      if (motionQuery.matches) {
        setMotion("static");
        setInView(false);
        observer.disconnect();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (motion !== "in" || !inView || held !== null) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % CARES.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [held, inView, motion]);

  const pending = motion === "pending";
  const entered = motion === "in";
  const current = held ?? active;

  return (
    <section
      ref={sectionRef}
      className="border-t border-border/50 bg-cream py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        <div
          className="md:col-span-5 md:pt-2"
          style={{
            opacity: pending ? 0 : 1,
            transform: pending ? "translateY(18px)" : "none",
            transition: entered
              ? "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          <p className="text-sm tracking-wide text-muted-foreground">
            What we take care of
          </p>
          <h2 className="mt-3 max-w-md font-serif text-3xl font-light leading-[1.12] text-ink text-balance md:text-5xl">
            The practical pieces of a beautiful trip.
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-muted-foreground">
            You tell us how you want to travel. We look after the arrangements
            that get you there, and the ones that keep the days easy.
          </p>
        </div>

        <ul className="md:col-span-7">
          {CARES.map((care, index) => {
            const isActive = motion !== "static" && index === current;
            return (
              <li
                key={care.title}
                className="relative grid gap-2 border-t border-border py-6 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-8 sm:py-7"
                style={{
                  opacity: pending ? 0 : 1,
                  transform: pending ? "translateY(22px)" : "none",
                  transition: entered
                    ? `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${120 + index * 90}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${120 + index * 90}ms`
                    : "none",
                }}
                onMouseEnter={() => setHeld(index)}
                onMouseLeave={() => setHeld(null)}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left bg-brass"
                  style={{
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
                <h3
                  className={`font-serif text-2xl font-light transition-colors duration-500 ${
                    isActive ? "text-teal" : "text-ink"
                  }`}
                >
                  {care.title}
                </h3>
                <p
                  className={`max-w-md text-sm leading-7 transition-colors duration-500 sm:pt-1.5 ${
                    isActive ? "text-ink/80" : "text-muted-foreground"
                  }`}
                >
                  {care.body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
