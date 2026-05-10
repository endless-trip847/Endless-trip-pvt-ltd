import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-india-luxury.jpg";
import { listPackages, listPosts } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";
import { Search, Calendar, Users, MapPin, Plane, Heart, Sparkles, ShieldCheck, BadgeIndianRupee, Headphones } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Endless Trips — Luxury Holiday Packages from India | Honeymoon, Family & Group Tours" },
      { name: "description", content: "India's most-loved travel atelier. Bespoke holiday packages to Kashmir, Ladakh, Goa, Dubai, Bali, Switzerland & 75+ countries. EMI options. 24×7 support. Save up to 30%." },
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
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Lake Palace Udaipur at golden hour — luxury India travel"
            className="h-full w-full object-cover"
            width={1600}
            height={1800}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/60 via-royal-deep/40 to-royal-deep/90" />
        </div>

        <div className="relative mx-auto flex min-h-[92vh] max-w-[1400px] flex-col justify-end px-6 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32">
          <div className="reveal max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-royal-deep shadow-gold">
              <Sparkles className="h-3 w-3" /> Monsoon Sale · Save up to 30%
            </span>
            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.95] tracking-tight text-ivory text-balance">
              Where India's<br />
              dreams <em className="text-gradient-gold not-italic">take flight.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ivory/85 text-pretty">
              Handcrafted holidays for the modern Indian traveller — palaces in Rajasthan, beaches in Bali, snow in Switzerland. All-inclusive. EMI available. Truly worry-free.
            </p>
          </div>

          {/* Search widget */}
          <div className="reveal relative mt-10 rounded-2xl bg-white/95 p-4 shadow-luxe backdrop-blur md:p-3" style={{ animationDelay: "200ms" }}>
            <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
              <Field icon={<MapPin className="h-4 w-4" />} label="Destination" value="Goa, India" />
              <Field icon={<Calendar className="h-4 w-4" />} label="Travel Date" value="Flexible" />
              <Field icon={<Users className="h-4 w-4" />} label="Travellers" value="2 Adults" />
              <Link
                to="/packages"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-saffron px-7 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-gold transition-transform hover:-translate-y-0.5 shine"
              >
                <Search className="h-4 w-4" /> Search
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 px-1 text-[11px] text-muted-foreground">
              <span className="font-semibold text-royal-deep">Popular:</span>
              {["Kashmir", "Bali Honeymoon", "Dubai", "Ladakh", "Switzerland", "Singapore"].map((t) => (
                <Link key={t} to="/packages" className="rounded-full border border-border bg-white px-3 py-1 hover:border-gold hover:text-royal">
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4 md:px-10">
          {[
            [<ShieldCheck className="h-6 w-6" />, "100% Trusted", "IATA · GST · Govt. recognised"],
            [<BadgeIndianRupee className="h-6 w-6" />, "Easy EMI", "0% EMI on all major banks"],
            [<Headphones className="h-6 w-6" />, "24×7 Support", "Indian advisor on WhatsApp"],
            [<Heart className="h-6 w-6" />, "12,000+ Travellers", "Avg. rating 4.8 ★ on Google"],
          ].map(([ic, t, b]) => (
            <div key={t as string} className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-gold text-royal-deep shadow-gold">
                {ic}
              </div>
              <div>
                <p className="font-display text-base font-semibold text-royal-deep">{t}</p>
                <p className="text-xs text-muted-foreground">{b}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ DESTINATION TILES ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Trending Destinations</span>
          <div className="mx-auto mt-3 gold-rule" />
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-royal-deep md:text-6xl text-balance">
            India's favourite getaways
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the snow-clad Himalayas to the turquoise waters of the Maldives — pick your next escape.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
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
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxe"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img src={d.img} alt={d.name} loading={i < 4 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-deep/85 via-royal-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                <h3 className="font-display text-2xl font-semibold drop-shadow">{d.name}</h3>
                <p className="text-xs text-gold">From ₹{d.from.toLocaleString("en-IN")}</p>
              </div>
              <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-royal-deep">
                Hot
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ OFFER BANNER ============ */}
      <section className="bg-gradient-royal py-12 text-ivory">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-gold text-royal-deep shadow-gold">
              <Plane className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">Limited Period Offer</p>
              <p className="font-display text-2xl font-semibold md:text-3xl">Honeymoon to Bali — flat ₹15,000 off + free spa</p>
            </div>
          </div>
          <Link to="/packages" className="rounded-full bg-gradient-gold px-7 py-3 text-xs font-bold uppercase tracking-widest text-royal-deep shadow-gold shine">
            Grab This Deal →
          </Link>
        </div>
      </section>

      {/* ============ FEATURED PACKAGES ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Handpicked Itineraries</span>
            <div className="mt-3 gold-rule" />
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-royal-deep md:text-6xl">
              Bestselling holiday packages
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              All-inclusive packages with hotels, sightseeing, transfers and Indian meals. Customize anything.
            </p>
          </div>
          <Link to="/packages" className="rounded-full border border-royal bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-royal-deep hover:bg-royal hover:text-ivory">
            View All Packages →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="relative overflow-hidden bg-gradient-royal py-24 text-ivory md:py-32">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-saffron/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <span className="eyebrow text-gold">Why Endless Trips</span>
            <div className="mt-3 gold-rule" />
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ivory md:text-6xl">
              The luxury you deserve.<br />
              <em className="text-gradient-gold not-italic">The trust you expect.</em>
            </h2>
            <p className="mt-6 text-ivory/75">
              We're not a booking website. We're your personal travel concierge — Indian-owned, India-trained, India-loved.
            </p>
          </div>
          <div className="space-y-8 md:col-span-7">
            {[
              ["Designed for Indian families", "Veg & Jain meal planning, kid-friendly activities, senior-friendly pace, Indian guides abroad."],
              ["Best price guarantee", "If you find the same package cheaper anywhere, we'll match it. No hidden costs, ever."],
              ["A real human, always", "WhatsApp your dedicated travel advisor anytime — before, during and after your trip."],
              ["Visa & forex sorted", "End-to-end visa assistance, forex cards, travel insurance, airport transfers — all in one place."],
            ].map(([t, b], i) => (
              <div key={t} className="flex gap-5 border-t border-ivory/15 pt-6">
                <span className="font-display text-3xl font-semibold text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ivory">{t}</h3>
                  <p className="mt-2 text-ivory/70">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Loved by 12,000+ Indian travellers</span>
          <div className="mx-auto mt-3 gold-rule" />
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-royal-deep md:text-6xl">
            Stories from happy guests
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { n: "Priya & Rohan", c: "Ahmedabad", t: "Bali Honeymoon", q: "Every detail was perfect — the villa, the candle-lit dinner, even the spa surprise. Truly luxurious." },
            { n: "The Mehta Family", c: "Mumbai", t: "Switzerland 9N", q: "Travelling with parents and kids was a breeze. Indian meals every day, comfortable pace, and warm guides." },
            { n: "Anjali Sharma", c: "Pune", t: "Kashmir 6N", q: "Endless Trips planned everything — from Srinagar shikara rides to Gulmarg gondola. Worth every rupee." },
          ].map((t) => (
            <div key={t.n} className="luxe-card flex h-full flex-col p-7">
              <p className="text-gold text-lg">★★★★★</p>
              <p className="mt-4 flex-1 font-serif text-lg italic text-royal-deep/85">"{t.q}"</p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-display text-lg font-semibold text-royal-deep">{t.n}</p>
                <p className="text-xs text-muted-foreground">{t.c} · {t.t}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ JOURNAL ============ */}
      <section className="bg-sand/40 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">From the Journal</span>
              <div className="mt-3 gold-rule" />
              <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-royal-deep md:text-6xl">Travel inspiration</h2>
            </div>
            <Link to="/journal" className="text-sm font-semibold uppercase tracking-widest text-royal hover:text-gold">All entries →</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {posts.map((p: any) => (
              <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="luxe-card group block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.hero_image ?? ""} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">{new Date(p.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-royal-deep text-balance">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative overflow-hidden bg-royal-deep text-ivory">
        <div className="absolute inset-0 opacity-30">
          <img src={heroImg} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-royal-deep via-royal-deep/85 to-royal-deep/60" />
        <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center md:px-10 md:py-32">
          <span className="eyebrow text-gold">Begin your story</span>
          <div className="mx-auto mt-3 gold-rule" />
          <h2 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-7xl text-balance">
            Where shall we send<br />
            <em className="text-gradient-gold not-italic">you next?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ivory/80">
            Free consultation. Honest advice. A travel plan in 24 hours — no pressure, ever.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="rounded-full bg-gradient-gold px-8 py-4 text-xs font-bold uppercase tracking-widest text-royal-deep shadow-gold shine">
              Plan My Holiday
            </Link>
            <a href="https://wa.me/917285064444" className="rounded-full border border-ivory/40 bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-widest text-ivory backdrop-blur hover:bg-white/10">
              WhatsApp Us
            </a>
          </div>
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

function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 transition hover:border-gold">
      <span className="text-gold">{icon}</span>
      <div className="flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-royal-deep">{value}</p>
      </div>
    </div>
  );
}
