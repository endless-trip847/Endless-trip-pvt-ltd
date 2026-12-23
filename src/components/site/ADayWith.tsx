import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const MOMENTS = [
  {
    time: "07:00 AM",
    title: "Alpine sunrise breakfast",
    body: "Coffee on a quiet terrace above the valley — the mountains wake before the crowds do.",
    image: "/trips/panoramic-switzerland-switzerland-and-paris.jpg",
    tall: false,
  },
  {
    time: "10:30 AM",
    title: "Old-town wander",
    body: "A private walk through lanes you would never find alone — markets, courtyards, a table for two.",
    image: "/trips/prague-vienna-and-budapest-tour-package-prague-budapest.jpg",
    tall: true,
  },
  {
    time: "03:00 PM",
    title: "Slow afternoon by the water",
    body: "Boat light on the Seine, or a lakeside pause — unhurried hours shaped around your pace.",
    image: "/trips/swiss-and-paris-paris.jpg",
    tall: false,
  },
  {
    time: "07:30 PM",
    title: "A table that feels local",
    body: "Dinner where the room knows your name — regional plates, quiet wine, no tourist script.",
    image: "/trips/scenic-europe-europe.jpg",
    tall: true,
  },
  {
    time: "Night",
    title: "City glow",
    body: "Bridges, lanterns, and the soft return to your stay — the day ends as carefully as it began.",
    image: "/trips/grand-wonders-of-europe-europe.jpg",
    tall: false,
  },
] as const;

export function ADayWith() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      section.style.height = "";
      track.style.transform = "";
      return;
    }

    const getTravel = () =>
      Math.max(0, track.scrollWidth - window.innerWidth);

    const updateHeight = () => {
      section.style.height = `${window.innerHeight + getTravel()}px`;
    };

    const updateTrack = () => {
      const travel = getTravel();
      const start = section.getBoundingClientRect().top + window.scrollY;
      const progress =
        travel > 0
          ? Math.min(1, Math.max(0, (window.scrollY - start) / travel))
          : 0;
      track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
    };

    const refresh = () => {
      updateHeight();
      updateTrack();
    };

    refresh();
    const t = window.setTimeout(refresh, 500);
    window.addEventListener("resize", refresh);
    window.addEventListener("scroll", updateTrack, { passive: true });
    const lenis = window.__lenis;
    lenis?.on("scroll", updateTrack);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", updateTrack);
      lenis?.off("scroll", updateTrack);
      track.style.transform = "";
      section.style.height = "";
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-teal-deep text-cream"
      aria-label="A day with Endless Trips"
    >
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 px-6 py-24 will-change-transform md:gap-10 md:px-12 md:py-28"
        >
          <div className="flex w-[min(88vw,420px)] shrink-0 flex-col justify-center md:w-[480px]">
            <p className="text-xs tracking-[0.22em] text-cream/45 uppercase">
              A sample day
            </p>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
              A Day with
              <span className="mt-2 block italic text-brass-light">
                Endless Trips
              </span>
            </h2>
            <p className="mt-8 max-w-sm text-sm leading-7 text-cream/60 md:text-base md:leading-8">
              Not a rigid itinerary — a rhythm. Sunrise stillness, a walk with
              someone who knows the lanes, an evening table that feels like
              yours. Every day is designed around how you like to travel.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex w-fit min-h-12 items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ivory"
            >
              Design my day
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink/10">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {MOMENTS.map((m) => (
            <article
              key={m.title}
              className={`flex w-[min(78vw,340px)] shrink-0 flex-col md:w-[380px] ${
                m.tall ? "md:pt-16" : "md:pt-0"
              }`}
            >
              <div
                className={`overflow-hidden bg-teal-deep/40 ${
                  m.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={m.image}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-5">
                <p className="text-xs tracking-[0.18em] text-brass-light uppercase">
                  {m.time}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light leading-snug text-cream md:text-[1.65rem]">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-cream/55">{m.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
