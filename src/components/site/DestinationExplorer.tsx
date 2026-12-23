import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { getMapRegion, listMapRegions, type MapRegionId } from "@/data/map-explorer";

gsap.registerPlugin(ScrollTrigger);

export function DestinationExplorer() {
  const [regionId, setRegionId] = useState<MapRegionId>("europe");
  const [activePin, setActivePin] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const regions = listMapRegions();
  const map = getMapRegion(regionId);
  const pins = map.pins;

  useEffect(() => {
    setActivePin(null);
  }, [regionId]);

  // Close the card on outside tap/click or Escape. Hover no longer closes it,
  // so the "Country guide" link inside the card stays reachable.
  useEffect(() => {
    if (!activePin) return;
    const onPointerDown = (e: PointerEvent) => {
      if (mapRef.current && !mapRef.current.contains(e.target as Node)) {
        setActivePin(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePin(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [activePin]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-explorer-fade]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  const activeDef = pins.find((pin) => pin.id === activePin);
  const activeCountry = activeDef?.country;

  const vbParts = map.viewBox.split(/\s+/).map(Number);
  const vw = vbParts[2] || 100;

  return (
    <section
      ref={sectionRef}
      className="border-t border-border/40 bg-cream px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-explorer-fade>
            <div className="flex items-start gap-5">
              <div
                aria-hidden="true"
                className="mt-1 hidden h-24 w-px shrink-0 bg-brass/50 md:block"
              />
              <div>
                <h2 className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-ink md:text-5xl lg:text-[3.25rem] text-balance">
                  Discover story-worthy places
                </h2>
                <p className="mt-6 max-w-md font-serif text-base leading-8 text-muted-foreground md:text-lg">
                  {map.blurb}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Map regions">
              {regions.map((region) => {
                const selected = region.id === regionId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setRegionId(region.id)}
                    className={[
                      "rounded-full px-4 py-2 text-sm transition",
                      selected
                        ? "bg-ink text-cream"
                        : "border border-ink/15 text-ink/70 hover:border-ink/35 hover:text-ink",
                    ].join(" ")}
                  >
                    {region.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/destinations"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium tracking-wide text-cream transition hover:bg-teal"
              >
                Explore all destinations
                <span className="grid h-6 w-6 place-items-center rounded-full bg-cream/15">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <div
            data-explorer-fade
            ref={mapRef}
            className="relative overflow-hidden rounded-sm bg-sand/35 p-3 md:p-5"
          >
            <div className="relative w-full">
              <img
                key={map.src}
                src={map.src}
                alt={`Map of ${map.label}`}
                className="mx-auto block h-auto w-full max-h-[520px] object-contain"
              />
              <svg
                viewBox={map.viewBox}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {pins.map((pin) => {
                  const isActive = activePin === pin.id;
                  const r = Math.max(2.4, vw * 0.014);
                  return (
                    <g
                      key={pin.id}
                      className="pointer-events-auto cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={pin.label}
                      aria-pressed={isActive}
                      // Hover previews only for a real mouse; touch relies on tap.
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setActivePin(pin.id);
                      }}
                      onFocus={() => setActivePin(pin.id)}
                      onClick={(e) => {
                        // A mouse click on a pin it is hovering keeps it open.
                        const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                        setActivePin(isActive && !mouse ? null : pin.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActivePin(isActive ? null : pin.id);
                        }
                      }}
                    >
                      {/* Invisible, larger hit area for fingers */}
                      <circle cx={pin.cx} cy={pin.cy} r={r * 3} className="fill-transparent" />
                      <circle
                        cx={pin.cx}
                        cy={pin.cy}
                        r={isActive ? r * 1.4 : r}
                        className={`transition-all duration-300 ${
                          isActive ? "fill-brass stroke-brass-light" : "fill-teal stroke-cream"
                        }`}
                        strokeWidth={isActive ? r * 0.35 : r * 0.25}
                      />
                      {isActive && (
                        <>
                          <circle
                            cx={pin.cx}
                            cy={pin.cy}
                            r={r * 2.1}
                            className="pointer-events-none fill-none stroke-brass/35"
                            strokeWidth={r * 0.18}
                          />
                          <text
                            x={pin.cx}
                            y={pin.cy - r * 2.2}
                            textAnchor="middle"
                            className="pointer-events-none fill-ink"
                            style={{ fontSize: Math.max(9, vw * 0.038) }}
                          >
                            {pin.label}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {activeDef && (
              <div
                className="relative z-10 mt-3 border border-border/60 bg-ivory/95 px-6 py-5 shadow-luxe backdrop-blur-sm transition-all sm:absolute sm:right-4 sm:top-4 sm:mt-0"
                role="status"
                aria-live="polite"
              >
                <p className="font-serif text-lg font-light text-ink">{activeDef.label}</p>
                {activeCountry ? (
                  <>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {activeCountry.bestTime}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activeCountry.days} · {activeCountry.budget}
                    </p>
                  </>
                ) : (
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Ask us to shape the days here.
                  </p>
                )}
                {activeDef.countrySlug ? (
                  <Link
                    to="/destinations/$country"
                    params={{ country: activeDef.countrySlug }}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-teal hover:underline"
                  >
                    Country guide <ArrowRight className="h-3 w-3" />
                  </Link>
                ) : (
                  <Link
                    to="/destinations"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-teal hover:underline"
                  >
                    All countries <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
