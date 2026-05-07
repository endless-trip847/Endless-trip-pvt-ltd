import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-himalaya.jpg";
import { listPackages, listPosts } from "@/server/site.functions";
import { PackageCard } from "@/components/site/PackageCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Endless Trips — Bespoke Holiday Packages from India · 75+ Countries" },
      { name: "description", content: "India's editorial travel atelier. Handcrafted holidays to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & more. 20+ years, 75+ countries." },
    ],
  }),
  loader: async () => {
    const [{ rows }, posts] = await Promise.all([listPackages({ data: { limit: 6 } }), listPosts()]);
    return { featured: rows, posts: posts.slice(0, 3) };
  },
  component: HomePage,
});

function HomePage() {
  const { featured, posts } = Route.useLoaderData();
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative overflow-hidden">
          <div className="grid min-h-[88vh] grid-cols-1 lg:grid-cols-12">
            <div className="order-2 flex flex-col justify-between px-6 py-12 md:px-12 lg:order-1 lg:col-span-5 lg:py-20">
              <p className="eyebrow reveal">Vol. XIV · A Travel Almanac · India 2026</p>
              <div className="reveal" style={{ animationDelay: "120ms" }}>
                <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-balance">
                  The world,<br />
                  <em className="text-terracotta">unhurried.</em>
                </h1>
                <p className="mt-8 max-w-md text-lg text-muted-foreground text-pretty">
                  For two decades we've been quietly designing journeys for Indian travellers — from a houseboat in Srinagar to a vineyard in Tuscany.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link to="/packages" className="rounded-full bg-ink px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-transform hover:-translate-y-0.5">
                    Explore packages
                  </Link>
                  <Link to="/contact" className="text-sm underline-offset-4 hover:underline">
                    or design your own →
                  </Link>
                </div>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-6 lg:mt-0">
                <Stat n="20+" l="Years" />
                <Stat n="75+" l="Countries" />
                <Stat n="12k+" l="Travellers" />
              </div>
            </div>
            <div className="relative order-1 lg:order-2 lg:col-span-7">
              <img
                src={heroImg}
                alt="Lone traveller above the clouds in the Himalayas"
                className="h-[60vh] w-full object-cover lg:h-full"
                width={1080}
                height={1920}
              />
              <div className="pointer-events-none absolute inset-0 grain" />
              <div className="absolute bottom-6 right-6 max-w-[220px] text-right text-cream/90">
                <p className="eyebrow text-cream/70">Plate I</p>
                <p className="mt-2 font-display text-base italic">"At sunrise above Tungnath, the Garhwal sky bled gold."</p>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-border bg-sand/40 py-4">
          <div className="marquee flex shrink-0 gap-12 whitespace-nowrap font-display text-2xl">
            {[..."Kashmir · Ladakh · Goa · Kerala · Bali · Dubai · Switzerland · Japan · Thailand · Maharashtra · Punjab · Egypt · Vietnam · Singapore · ".repeat(2)].join("")}
            {/* duplicate for seamless loop */}
            <span>Kashmir · Ladakh · Goa · Kerala · Bali · Dubai · Switzerland · Japan · Thailand · Maharashtra · Punjab · Egypt · Vietnam · Singapore ·&nbsp;</span>
            <span>Kashmir · Ladakh · Goa · Kerala · Bali · Dubai · Switzerland · Japan · Thailand · Maharashtra · Punjab · Egypt · Vietnam · Singapore ·&nbsp;</span>
          </div>
        </div>
      </section>

      {/* Featured packages */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="eyebrow">Section 01 — Featured Itineraries</p>
            <h2 className="mt-3 font-display text-5xl tracking-tight md:text-7xl">Handpicked for the season.</h2>
          </div>
          <Link to="/packages" className="text-sm uppercase tracking-widest underline-offset-4 hover:underline">
            View all 45 →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* Editorial split */}
      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="eyebrow text-cream/60">Section 02 — Why Endless</p>
            <h2 className="mt-3 font-display text-5xl text-cream md:text-6xl">A travel atelier, not a booking engine.</h2>
          </div>
          <div className="space-y-10 md:col-span-7">
            {[
              ["75+ countries, two decades.", "From a chai stall in Old Delhi to a Michelin table in Kyoto — we know the route, the timing, the aunty who runs the homestay."],
              ["Designed in India.", "Visa briefings in Hindi or English, vegetarian meal planning, Indian-friendly itineraries, ₹ pricing without surprises."],
              ["A human at the other end.", "WhatsApp support before, during and after your trip — from the same advisor who designed it."],
            ].map(([t, b]) => (
              <div key={t} className="border-t border-cream/15 pt-6">
                <h3 className="font-display text-3xl text-cream">{t}</h3>
                <p className="mt-3 text-cream/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="eyebrow">Section 03 — From the Journal</p>
            <h2 className="mt-3 font-display text-5xl tracking-tight md:text-7xl">Notes from the road.</h2>
          </div>
          <Link to="/journal" className="text-sm uppercase tracking-widest underline-offset-4 hover:underline">All entries →</Link>
        </div>
        <div className="grid gap-12 md:grid-cols-3">
          {posts.map((p: any) => (
            <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="group">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={p.hero_image ?? ""} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="eyebrow mt-4">{new Date(p.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug text-balance">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-sand/40">
        <div className="mx-auto max-w-[1400px] px-6 py-24 text-center md:px-10">
          <p className="eyebrow">Final folio</p>
          <h2 className="mt-4 font-display text-5xl md:text-8xl">Where shall we send you?</h2>
          <Link to="/contact" className="mt-10 inline-block rounded-full bg-ink px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cream">
            Begin your itinerary
          </Link>
        </div>
      </section>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-terracotta">{n}</p>
      <p className="eyebrow mt-1">{l}</p>
    </div>
  );
}
