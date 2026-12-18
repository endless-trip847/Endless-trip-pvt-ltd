import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-india-luxury.jpg";
import { listPackages, listPosts } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";
import { Search, MapPin, Calendar, Users, Mountain, Palmtree, Building2, Snowflake, Heart, Tent, Plane, Waves, Sun, Star, ShieldCheck, Headphones, BadgeIndianRupee } from "lucide-react";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Endless Trips - Bespoke Holiday Packages from India" },
      { name: "description", content: "India's most-loved travel company. Bespoke holiday packages to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & 75+ countries. EMI options. 24×7 support." },
      { property: "og:title", content: "Endless Trips - Bespoke Holiday Packages from India" },
      { property: "og:description", content: "India's most-loved travel company. Bespoke holiday packages to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & 75+ countries. EMI options. 24×7 support." },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" },
    ],
  }),
  loader: async () => {
    const [{ rows }, posts] = await Promise.all([listPackages({ data: { limit: 8 } }), listPosts()]);
    return { featured: rows, posts: posts.slice(0, 3) };
  },
  component: HomePage,
});

const categories = [
  { icon: Mountain, label: "Mountains" },
  { icon: Palmtree, label: "Beaches" },
  { icon: Heart, label: "Honeymoon" },
  { icon: Snowflake, label: "Snow" },
  { icon: Building2, label: "Cities" },
  { icon: Tent, label: "Adventure" },
  { icon: Waves, label: "Islands" },
  { icon: Sun, label: "Desert" },
  { icon: Plane, label: "International" },
];

function HomePage() {
  const { featured, posts } = Route.useLoaderData();
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="bg-secondary/70">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-12 md:grid-cols-12 md:px-10 md:py-16 lg:gap-16">
          <div className="relative z-10 md:col-span-5 lg:col-span-5">
            <p className="eyebrow">Thoughtful holidays, made personal</p>
            <h1 className="mt-5 max-w-xl font-display text-5xl font-medium leading-[1.03] tracking-normal text-ink md:text-6xl lg:text-7xl text-balance">
              Find your kind of <span className="text-forest">somewhere.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:text-lg">
              Easy-going escapes, carefully planned for the way India likes to travel - with the right comforts and the freedom to explore.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/packages" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90">
                <Search className="h-4 w-4" /> Explore holidays
              </Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-muted">
                Talk to a travel designer
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-secondary bg-rausch-soft text-xs font-semibold text-primary">A</span>
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-secondary bg-gold-light text-xs font-semibold text-ink">M</span>
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-secondary bg-secondary text-xs font-semibold text-forest">R</span>
              </span>
              <span><strong className="font-semibold text-foreground">Made for Indian travellers</strong><br />Personal help, from first idea to homecoming</span>
            </div>
          </div>

          <div className="relative md:col-span-7 lg:col-span-7">
            <div className="absolute -left-5 top-10 z-10 hidden rounded-2xl border border-border/70 bg-background/95 px-4 py-3 shadow-soft lg:block">
              <p className="text-xs font-semibold text-forest">A little more you</p>
              <p className="mt-1 text-xs text-muted-foreground">Every trip, thoughtfully tailored</p>
            </div>
            <div className="relative h-[360px] overflow-hidden rounded-[2rem] shadow-luxe sm:h-[440px] md:h-[500px]">
              <img src={heroImg} alt="A peaceful view across an Indian mountain landscape" width={1920} height={1280} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-hero" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-cream sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase text-cream/75">Take the scenic route</p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl">The Himalaya, at your pace</p>
                </div>
                <span className="mb-1 hidden rounded-full border border-cream/45 px-3 py-1.5 text-xs text-cream/90 sm:inline-flex">From India, with care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORY ROW ============ */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1400px] gap-8 overflow-x-auto px-6 py-4 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c, i) => (
            <Link
              key={c.label}
              to="/packages"
              className={`flex shrink-0 flex-col items-center gap-1.5 border-b-2 pb-3 pt-1 text-xs font-semibold transition ${i === 0 ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:border-primary/30 hover:text-foreground"}`}
            >
              <c.icon className="h-6 w-6" strokeWidth={1.5} />
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ============ FEATURED GRID ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div><p className="eyebrow">A good place to begin</p><h2 className="mt-2 font-display text-3xl font-medium text-foreground md:text-4xl">Journeys travellers return to</h2></div>
          <Link to="/packages" className="hidden text-sm font-semibold text-primary underline-offset-4 hover:underline md:inline">View all holidays →</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* ============ DESTINATION TILES ============ */}
      <section className="bg-secondary/60 py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-7 flex items-end justify-between">
          <div><p className="eyebrow">A change of scene</p><h2 className="mt-2 font-display text-3xl font-medium text-foreground md:text-4xl">Where would you like to wake up?</h2></div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { name: "Kashmir", img: "/trips/kashmir-kashmir-india.jpg", from: 18999 },
            { name: "Goa", img: "/trips/goa-goa.jpg", from: 12999 },
            { name: "Dubai", img: "/trips/amazing-dubai-dubai.jpg", from: 34999 },
            { name: "Bali", img: "/trips/discover-bali-bali.jpg", from: 42999 },
            { name: "Ladakh", img: "/trips/leh-ladakh-ladakh.jpg", from: 24999 },
            { name: "Kerala", img: "/trips/kerala-kerala.jpg", from: 14999 },
            { name: "Switzerland", img: "/trips/panoramic-switzerland-switzerland-and-paris.jpg", from: 124999 },
            { name: "Singapore", img: "/trips/dreamland-singapore-singapore.jpg", from: 49999 },
          ].map((d, i) => (
            <Link
              key={d.name}
              to="/packages"
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                <img src={d.img} alt={`${d.name} holiday destination`} loading="lazy" width={800} height={1000} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <p className="text-[15px] font-semibold text-foreground">{d.name}</p>
                <p className="text-xs text-muted-foreground">From ₹{d.from.toLocaleString("en-IN")}</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* ============ TRUST BAND ============ */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4 md:px-10">
          {[
            [<ShieldCheck className="h-6 w-6" />, "100% Trusted", "IATA · GST · Govt. recognised"],
            [<BadgeIndianRupee className="h-6 w-6" />, "0% EMI", "On all major Indian banks"],
            [<Headphones className="h-6 w-6" />, "24×7 Support", "Real humans on WhatsApp"],
            [<Star className="h-6 w-6 fill-current" />, "4.8 / 5", "From 12,000+ Google reviews"],
          ].map(([ic, t, b]) => (
            <div key={t as string} className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                {ic}
              </div>
              <div>
                <p className="text-base font-bold text-foreground">{t}</p>
                <p className="text-sm text-muted-foreground">{b}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ EDITORIAL CTA ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 overflow-hidden rounded-3xl border border-border bg-secondary/60 p-7 md:grid-cols-2 md:p-12 lg:p-16">
          <div>
            <p className="eyebrow">A human touch, whenever you need it</p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground md:text-5xl text-balance">
              Tell us your dream. We'll handle every detail.
            </h2>
            <p className="mt-4 max-w-md text-foreground/70">
              A relaxed conversation, honest advice and a thoughtful plan for your dates, your people and the way you like to travel.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white hover:bg-rausch-deep">
                Plan my holiday
              </Link>
              <a href="https://wa.me/917285064444" className="rounded-full border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-muted">
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              "/trips/kashmir-and-vaishno-devi-kashmir-india.jpg",
              "/trips/kerala-kerala.jpg",
              "/trips/goa-goa.jpg",
              "/trips/leh-ladakh-ladakh.jpg",
            ].map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" width={600} height={600} className={`aspect-square w-full rounded-xl object-cover ${i % 2 ? "translate-y-6" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">What travellers are saying</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { n: "Priya & Rohan", c: "Ahmedabad", t: "Bali Honeymoon", q: "Every detail was perfect - the villa, the candle-lit dinner, even the spa surprise." },
            { n: "The Mehta Family", c: "Mumbai", t: "Switzerland 9N", q: "Travelling with parents and kids was a breeze. Indian meals every day, comfortable pace." },
            { n: "Anjali Sharma", c: "Pune", t: "Kashmir 6N", q: "From Srinagar shikara rides to Gulmarg gondola - worth every rupee." },
          ].map((t) => (
            <div key={t.n} className="rounded-2xl border border-border bg-white p-7 transition hover:shadow-luxe">
              <div className="flex gap-0.5 text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-4 text-foreground/85">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-rausch-soft text-sm font-bold text-primary">
                  {t.n.split(" ").map(s => s[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.n}</p>
                  <p className="text-xs text-muted-foreground">{t.c} · {t.t}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ JOURNAL ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">From our journal</h2>
          <Link to="/journal" className="hidden text-sm font-semibold text-foreground underline-offset-4 hover:underline md:inline">All entries →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p: any) => (
            <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <img src={p.hero_image ?? ""} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {new Date(p.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}
              </p>
              <h3 className="mt-1 text-lg font-bold leading-snug text-foreground text-balance">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/917285064444"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[oklch(0.62_0.18_145)] px-5 py-3 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607z"/></svg>
        Chat
      </a>
    </>
  );
}

function SearchField({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <button className="flex flex-1 items-center gap-3 rounded-2xl px-5 py-3 text-left transition hover:bg-muted">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-rausch-soft">{icon}</span>
      <span>
        <span className="block text-[11px] font-bold uppercase tracking-wider text-foreground">{label}</span>
        <span className="block text-sm text-muted-foreground">{value}</span>
      </span>
    </button>
  );
}
