import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { listPosts } from "@/lib/site.functions";
import { featuredCountries } from "@/data/countries";
import { HeroVideo } from "@/components/site/HeroVideo";
import { TextMarquee } from "@/components/site/TextMarquee";
import { EuropeStories } from "@/components/site/EuropeStories";
import { DestinationExplorer } from "@/components/site/DestinationExplorer";
import { ADayWith } from "@/components/site/ADayWith";
import { WhyTravelWithUs } from "@/components/site/WhyTravelWithUs";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { pageHead, SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead({
      title: "Endless Trips — Europe & beyond, bespoke holidays from India",
      description:
        "Tailor-fit luxury travel guidance for Indian travellers — Europe-led holidays and journeys worldwide, crafted around how you like to explore.",
      path: "/",
    });
    return {
      meta: [...head.meta, { name: "twitter:card", content: "summary_large_image" }],
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: "/video/hero-touristy-poster.jpg",
          fetchpriority: "high",
        },
      ],
    };
  },
  loader: async () => {
    const posts = await listPosts();
    return {
      featured: featuredCountries().slice(0, 6),
      posts: posts.slice(0, 3),
    };
  },
  component: HomePage,
});

const STEPS = [
  {
    num: "01",
    title: "Discover",
    body: "Tell us what excites you — the mountains, the coast, the cities you've dreamt about. We listen.",
  },
  {
    num: "02",
    title: "Curate",
    body: "We shape a day-by-day plan with hand-picked stays, local experiences and seamless logistics.",
  },
  {
    num: "03",
    title: "Refine",
    body: "We fine-tune every detail together — pace, meals, budget, comfort level — until it feels perfect.",
  },
  {
    num: "04",
    title: "Escape",
    body: "You travel with 24/7 on-ground support and the confidence that someone has your back, always.",
  },
] as const;

function HomePage() {
  const { featured, posts } = Route.useLoaderData();
  const stepsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!stepsRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-step]", {
        opacity: 0,
        y: 32,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 80%",
          once: true,
          invalidateOnRefresh: true,
        },
      });
    }, stepsRef);

    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 400);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* ============ HERO ============ */}
      <HeroVideo
        src="https://yhupzytmtxziritphhfu.supabase.co/storage/v1/object/public/site-media/hero-touristy-4k.mp4"
        poster="/video/hero-touristy-poster.jpg?v=3"
        className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-6 pb-[4.75rem] pt-28 md:px-12 md:pb-24 lg:px-16"
      >
        <div className="max-w-2xl text-left">
          <h1 className="font-serif font-light leading-[1.08] tracking-tight text-cream text-balance [text-shadow:0_1px_18px_rgba(7,58,73,0.35)]">
            <span className="block text-5xl md:text-6xl lg:text-[4.25rem]">
              Your journey,
            </span>
            <span className="mt-3 block text-[1.35rem] leading-snug text-cream md:mt-3.5 md:text-3xl lg:text-[2.15rem]">
              Beautifully designed for{" "}
              <em className="endless-shimmer font-serif italic">Endless</em>{" "}
              memories
            </span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-8">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium tracking-wide text-ink shadow-soft transition hover:bg-ivory"
            >
              Plan your journey
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink/10">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              to="/destinations"
              className="inline-flex min-h-12 items-center rounded-full border border-cream/55 bg-cream/10 px-7 py-3 text-sm font-medium tracking-wide text-cream backdrop-blur-[2px] transition hover:border-cream/80 hover:bg-cream/16"
            >
              View countries
            </Link>
          </div>
        </div>
      </HeroVideo>

      {/* ============ STORY ============ */}
      <section className="bg-cream px-6 py-28 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <div
              aria-hidden="true"
              className="mb-8 h-px w-10 bg-brass/60"
            />
            <h2 className="font-serif text-4xl font-light leading-[1.12] tracking-tight text-ink md:text-6xl lg:text-[4rem] text-balance">
              Hand-built, with a lot of heart.
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-muted-foreground md:text-lg md:leading-9">
              Endless Trips is a hand-built business. Every journey is tailored
              personally — not assembled from a template, not managed by a call
              centre. Each client is looked after by us, from the first
              conversation to the last day of travel. The experience is always
              personalised, always considered, always ours to give.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium tracking-wide text-cream transition hover:bg-teal"
              >
                Our story
                <span className="grid h-6 w-6 place-items-center rounded-full bg-cream/15">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center rounded-full border border-ink/20 px-7 py-3 text-sm font-medium tracking-wide text-ink transition hover:border-ink/40 hover:bg-sand/60"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhyTravelWithUs />

      <ADayWith />
      <TextMarquee />
      <EuropeStories />
      <DestinationExplorer />

      {/* ============ FEATURED COUNTRIES ============ */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-sm tracking-wide text-muted-foreground">
                Countries
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-ink md:text-5xl text-balance">
                Start with a country
              </h2>
            </div>
            <Link
              to="/destinations"
              className="hidden text-sm font-medium text-ink underline-offset-4 hover:underline md:inline"
            >
              All countries
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((country) => (
              <Link
                key={country.slug}
                to="/destinations/$country"
                params={{ country: country.slug }}
                className="group block overflow-hidden rounded-2xl shadow-luxe"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <img
                    src={country.image}
                    alt={country.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/85 via-teal-deep/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                    <h3 className="font-display text-3xl font-light text-cream drop-shadow">
                      {country.name}
                    </h3>
                    <p className="mt-1 text-xs text-brass-light">
                      {country.bestTime} · {country.days}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW WE PLAN ============ */}
      <section ref={stepsRef} className="border-t border-border/50 bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm tracking-wide text-muted-foreground">How we plan</p>
            <h2 className="mt-3 font-serif text-3xl font-light text-ink md:text-5xl text-balance">
              One designer. Four careful steps.
            </h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step) => (
              <div key={step.num} data-step className="border-t border-border pt-6">
                <span className="font-serif text-sm tracking-[0.14em] text-brass">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-light text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ JOURNAL ============ */}
      {posts.length > 0 && (
        <section className="bg-cream py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="mb-12 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm tracking-wide text-muted-foreground">Journal</p>
                <h2 className="mt-3 font-serif text-3xl font-light text-ink md:text-5xl">
                  Notes from the road
                </h2>
              </div>
              <Link
                to="/journal"
                className="hidden text-sm font-medium text-ink underline-offset-4 hover:underline md:inline"
              >
                All entries
              </Link>
            </div>
            <div className="grid gap-10 md:grid-cols-3">
              {posts.map((p) => (
                <Link
                  key={p.id}
                  to="/journal/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-sand">
                    <img
                      src={p.hero_image ?? ""}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-5 text-xs tracking-wide text-muted-foreground">
                    {new Date(p.published_at ?? "").toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-light leading-snug text-ink text-balance">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ CTA ============ */}
      <section className="bg-teal px-6 py-24 text-center md:px-10 md:py-32">
        <p className="text-sm tracking-wide text-cream/55">Ready when you are</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-light leading-[1.15] text-cream md:text-6xl text-balance">
          Not sure what to do, or when?
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-8 text-cream/70">
          Tell us the vibe, the occasion, who is travelling and your dates.
          We will come back with our best recommendations.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-sm font-medium tracking-wide text-ink transition hover:bg-ivory"
          >
            Ask for recommendations <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-cream/10"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
