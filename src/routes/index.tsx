import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-india-luxury.jpg";
import { listPackages, listPosts } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";
import { Search, MapPin, Calendar, Users, Mountain, Palmtree, Building2, Snowflake, Heart, Tent, Plane, Waves, Sun, Star, ShieldCheck, Headphones, BadgeIndianRupee } from "lucide-react";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Endless Trips — Bespoke Holiday Packages from India" },
      { name: "description", content: "India's most-loved travel company. Bespoke holiday packages to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & 75+ countries. EMI options. 24×7 support." },
      { property: "og:title", content: "Endless Trips — Bespoke Holiday Packages from India" },
      { property: "og:description", content: "India's most-loved travel company. Bespoke holiday packages to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & 75+ countries. EMI options. 24×7 support." },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      { rel: "preload", as: "image", href: "/src/assets/hero-india-luxury.jpg", fetchpriority: "high" } as any,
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
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Luxury India and world travel destinations curated by Endless Trips"
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-[1200px] flex-col items-center justify-center px-6 py-24 text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Trusted by 12,000+ Indian travellers
          </span>
          <h1 className="reveal mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight text-white text-balance">
            Endless Trips — Bespoke Holiday<br />
            <span className="text-white/90">Packages from India.</span>
          </h1>
          <p className="reveal mt-5 max-w-xl text-lg text-white/90" style={{ animationDelay: "120ms" }}>
            Discover hand-picked stays and experiences across India and the world — designed for the way Indians travel.
          </p>

          {/* Airbnb-style pill search */}
          <div className="reveal mt-10 w-full max-w-3xl" style={{ animationDelay: "220ms" }}>
            <div className="flex flex-col items-stretch divide-y divide-border rounded-3xl border border-border bg-white p-1.5 shadow-luxe md:flex-row md:items-center md:divide-x md:divide-y-0">
              <SearchField icon={<MapPin className="h-4 w-4 text-primary" />} label="Where" value="Anywhere in India" />
              <SearchField icon={<Calendar className="h-4 w-4 text-primary" />} label="When" value="Add dates" />
              <SearchField icon={<Users className="h-4 w-4 text-primary" />} label="Who" value="2 adults" />
              <Link to="/packages" className="m-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-rausch-deep">
                <Search className="h-4 w-4" /> Search
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              {["Kashmir", "Bali Honeymoon", "Dubai", "Ladakh", "Switzerland", "Singapore"].map((t) => (
                <Link key={t} to="/packages" className="rounded-full bg-white/90 px-3 py-1.5 font-medium text-foreground hover:bg-white">
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORY ROW ============ */}
      <section className="sticky top-[73px] z-30 border-b border-border bg-white">
        <div className="mx-auto flex max-w-[1400px] gap-8 overflow-x-auto px-6 py-4 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c, i) => (
            <Link
              key={c.label}
              to="/packages"
              className={`flex shrink-0 flex-col items-center gap-1.5 border-b-2 pb-3 pt-1 text-xs font-semibold transition ${i === 0 ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:border-foreground/30 hover:text-foreground"}`}
            >
              <c.icon className="h-6 w-6" strokeWidth={1.5} />
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ============ FEATURED GRID ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Popular trips for Indians</h2>
          <Link to="/packages" className="hidden text-sm font-semibold text-foreground underline-offset-4 hover:underline md:inline">Show all →</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* ============ DESTINATION TILES ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Inspiration for your next trip</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { name: "Kashmir", img: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800", from: 18999 },
            { name: "Goa", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800", from: 12999 },
            { name: "Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800", from: 34999 },
            { name: "Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", from: 42999 },
            { name: "Ladakh", img: "https://images.unsplash.com/photo-1589802757466-091339338b6b?w=800", from: 24999 },
            { name: "Kerala", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800", from: 14999 },
            { name: "Switzerland", img: "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=800", from: 124999 },
            { name: "Singapore", img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800", from: 49999 },
          ].map((d, i) => (
            <Link
              key={d.name}
              to="/packages"
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                <img src={d.img} alt={`${d.name} holiday destination`} loading={i < 4 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <p className="text-[15px] font-semibold text-foreground">{d.name}</p>
                <p className="text-xs text-muted-foreground">From ₹{d.from.toLocaleString("en-IN")}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ TRUST BAND ============ */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4 md:px-10">
          {[
            [<ShieldCheck className="h-6 w-6" />, "100% Trusted", "IATA · GST · Govt. recognised"],
            [<BadgeIndianRupee className="h-6 w-6" />, "0% EMI", "On all major Indian banks"],
            [<Headphones className="h-6 w-6" />, "24×7 Support", "Real humans on WhatsApp"],
            [<Star className="h-6 w-6 fill-current" />, "4.8 / 5", "From 12,000+ Google reviews"],
          ].map(([ic, t, b]) => (
            <div key={t as string} className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rausch-soft text-primary">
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
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
        <div className="grid gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-rausch-soft via-white to-secondary p-10 md:grid-cols-2 md:p-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Plan with a human</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              Tell us your dream. We'll handle every detail.
            </h2>
            <p className="mt-4 max-w-md text-foreground/70">
              Free consultation. Honest advice. A travel plan in 24 hours — no pressure, ever. Veg & Jain meals, Indian guides abroad, EMI options included.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white hover:bg-rausch-deep">
                Plan my holiday
              </Link>
              <a href="https://wa.me/917285064444" className="rounded-full border border-foreground/15 bg-white px-7 py-3.5 text-sm font-semibold text-foreground hover:border-foreground">
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600",
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
              "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=600",
              "https://images.unsplash.com/photo-1473625247510-8ceb1760943f?w=600",
            ].map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" className={`aspect-square w-full rounded-2xl object-cover ${i % 2 ? "translate-y-6" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">What travellers are saying</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { n: "Priya & Rohan", c: "Ahmedabad", t: "Bali Honeymoon", q: "Every detail was perfect — the villa, the candle-lit dinner, even the spa surprise." },
            { n: "The Mehta Family", c: "Mumbai", t: "Switzerland 9N", q: "Travelling with parents and kids was a breeze. Indian meals every day, comfortable pace." },
            { n: "Anjali Sharma", c: "Pune", t: "Kashmir 6N", q: "From Srinagar shikara rides to Gulmarg gondola — worth every rupee." },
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
