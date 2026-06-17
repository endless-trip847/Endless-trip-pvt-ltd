import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getPackage, listPackages } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";
import {
  Check, X, Star, Clock, MapPin, Plane, Hotel, Utensils, Car, Phone,
  MessageCircle, ChevronDown, Shield, CreditCard, Users, Sparkles,
} from "lucide-react";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/packages/$slug")({
  loader: async ({ params }) => {
    const pkg = await getPackage({ data: { slug: params.slug } });
    if (!pkg) throw notFound();
    const { rows } = await listPackages({ data: { region: pkg.region, limit: 8 } });
    const related = (rows ?? []).filter((r: any) => r.slug !== pkg.slug).slice(0, 3);
    return { pkg, related };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Package | Endless Trips" }] };
    const p = loaderData.pkg;
    const url = `${SITE}/packages/${params.slug}`;
    const shortTitle = `${p.title} - ${p.days}D/${p.nights}N | Endless Trips`;
    const title = shortTitle.length <= 60 ? shortTitle : `${p.title} | Endless Trips`.slice(0, 60);
    const desc = `${p.title}: ${p.days} days in ${p.destination} from ₹${p.price.toLocaleString("en-IN")}. Flights, hotels, sightseeing and Indian meals included.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
        { property: "og:image", content: String(p.hero_image ?? "") },
        { property: "product:price:amount", content: String(p.price) },
        { property: "product:price:currency", content: "INR" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.title,
            image: p.hero_image ? [p.hero_image] : [],
            description: p.summary ?? desc,
            brand: { "@type": "Brand", name: "Endless Trips" },
            aggregateRating: p.rating
              ? { "@type": "AggregateRating", ratingValue: Number(p.rating).toFixed(1), reviewCount: 50 }
              : undefined,
            offers: {
              "@type": "Offer", url, priceCurrency: "INR", price: p.price,
              availability: "https://schema.org/InStock",
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-5xl">Package not found</h1>
      <Link to="/packages" className="mt-6 inline-block underline">View all packages</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Couldn't load this package</h1>
      <p className="mt-4 text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: PackageDetail,
});

type ItineraryDay = { day: number; title: string; description: string };

function buildItinerary(pkg: any): ItineraryDay[] {
  const dbItin = Array.isArray(pkg.itinerary) ? pkg.itinerary : [];
  if (dbItin.length > 0) {
    return dbItin.map((d: any, i: number) => ({
      day: d.day ?? i + 1,
      title: d.title ?? `Day ${i + 1}`,
      description: d.description ?? d.body ?? "",
    }));
  }
  const dest = pkg.destination;
  const days = pkg.days || 5;
  const arc: { title: (d: string) => string; description: (d: string) => string }[] = [
    { title: (d) => `Arrival in ${d}`, description: (d) => `Welcome to ${d}. Meet our local representative at the airport, transfer to your hotel in a private vehicle, and settle in. Spend the evening at leisure - a short orientation walk near your hotel is a lovely way to ease into the destination.` },
    { title: (d) => `${d} city highlights`, description: (d) => `After breakfast, head out for a guided half-day tour of ${d}'s most iconic landmarks. Lunch at a hand-picked restaurant (veg/Jain options available). Afternoon at leisure for shopping or a café stop before returning to your hotel.` },
    { title: (d) => `Excursion day`, description: (d) => `A full-day excursion to one of the marquee sights around ${d}. Expect scenic drives, photo stops, an unhurried lunch, and time to truly absorb the place. Back to your hotel by early evening.` },
    { title: (d) => `Culture & cuisine`, description: (d) => `Today is about getting under the skin of ${d} - a heritage walk, a local market visit, and a curated tasting of regional cuisine. Evening reserved for a sunset view or an optional cultural experience.` },
    { title: (d) => `Nature & adventure`, description: (d) => `Step out of the city for nature and soft adventure - your choice of options is shared in advance so the day fits your pace and interests. Indian-friendly meals throughout.` },
    { title: (d) => `Leisure & shopping`, description: (d) => `A flexible day - sleep in, hit the spa, or head out with our local guide for the city's best shopping districts and hidden artisan stores. Final group dinner included.` },
    { title: (d) => `Departure from ${d}`, description: (d) => `Breakfast at the hotel, time for last-minute shopping, and a comfortable private transfer back to the airport. Until next time!` },
  ];
  const out: ItineraryDay[] = [];
  for (let i = 0; i < days; i++) {
    const isLast = i === days - 1;
    const tpl = isLast ? arc[arc.length - 1] : arc[Math.min(i, arc.length - 2)];
    out.push({
      day: i + 1,
      title: tpl.title(dest),
      description: tpl.description(dest),
    });
  }
  return out;
}

const INCLUSIONS = [
  { icon: Hotel, label: "Handpicked 4★/5★ hotel stays on twin-sharing basis" },
  { icon: Utensils, label: "Daily breakfast - veg, Jain and non-veg options" },
  { icon: Car, label: "All airport and inter-city transfers in private vehicle" },
  { icon: MapPin, label: "Sightseeing and entrance fees as per the itinerary" },
  { icon: Users, label: "English & Hindi-speaking local guides where applicable" },
  { icon: Shield, label: "24x7 WhatsApp support from our India office" },
];

const EXCLUSIONS = [
  "International / domestic airfare (can be added on request)",
  "Travel insurance and visa fees",
  "Anything not specifically listed under inclusions",
  "Personal expenses - tips, laundry, telephone, mini-bar",
  "Lunch and dinner unless mentioned in inclusions",
  "Costs arising from delays or events beyond our control",
];

const FAQS = [
  {
    q: "Is this package fully customisable?",
    a: "Absolutely. Every itinerary is a starting point. Add a hotel night, swap a city, upgrade your room category, add experiences - our designers will quote it within hours.",
  },
  {
    q: "What's the booking and payment process?",
    a: "Confirm your dates and traveller details, pay a 25% deposit to block bookings, balance is due 15 days before departure. EMI options available on most major cards.",
  },
  {
    q: "Are Indian / Jain meals available?",
    a: "Yes. We pre-arrange veg, Jain and Indian-style meals at every hotel and most restaurants. Just tell us your preference at the time of booking.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Free cancellation up to 30 days before departure. Between 30-15 days, deposit is retained. Within 15 days, charges as per supplier terms - shared transparently at booking.",
  },
  {
    q: "Do you handle visa and forex?",
    a: "Yes, we assist with visa documentation and forex pickup at concierge rates. International airfare can be ticketed in the same booking.",
  },
];

function PackageDetail() {
  const { pkg, related } = Route.useLoaderData();
  const itinerary = buildItinerary(pkg);
  const totalHighlights: string[] = (Array.isArray(pkg.highlights) && pkg.highlights.length > 0)
    ? pkg.highlights
    : [
        `${pkg.days} days, ${pkg.nights} nights of curated experiences`,
        `Handpicked stays across ${pkg.destination}`,
        `Private transfers and English/Hindi guides`,
        `Indian-friendly meal plan throughout`,
        `24x7 on-trip support on WhatsApp`,
      ];

  return (
    <article className="bg-background">
      {/* Hero */}
      <header className="relative">
        <div className="relative h-[58vh] min-h-[480px] overflow-hidden md:h-[72vh]">
          <img src={pkg.hero_image} alt={pkg.title} className="h-full w-full object-cover" fetchpriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:px-12 md:pb-16">
            <div className="mx-auto max-w-[1400px] text-cream">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/70">
                <Link to="/" className="hover:text-cream">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/packages" className="hover:text-cream">Packages</Link>
                <span className="mx-2">/</span>
                <span className="text-cream">{pkg.destination}</span>
              </nav>
              <p className="eyebrow text-cream/80">{pkg.region === "international" ? "International" : "Domestic India"} · {pkg.destination}</p>
              <h1 className="mt-2 font-display text-4xl leading-[1] tracking-tight text-cream md:text-7xl text-balance">{pkg.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/90">
                <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" /> {pkg.days} Days · {pkg.nights} Nights</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {pkg.destination}</span>
                <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-current text-gold" /> {Number(pkg.rating).toFixed(1)} / 5</span>
                {pkg.bestseller && <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink">Bestseller</span>}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky tabs */}
      <SectionNav />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-12 md:grid-cols-12 md:gap-16 md:px-10 md:py-20">
        {/* Main content */}
        <div className="md:col-span-8 space-y-20">
          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <p className="eyebrow">Overview</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">A {pkg.days}-day window into {pkg.destination}.</h2>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              {pkg.summary ?? `Our ${pkg.title} itinerary balances the must-see icons of ${pkg.destination} with quiet hours away from the crowds. Hand-picked stays, private transfers and an Indian-friendly food plan throughout.`}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat icon={Clock} label="Duration" value={`${pkg.days}D / ${pkg.nights}N`} />
              <Stat icon={MapPin} label="Destination" value={pkg.destination} />
              <Stat icon={Plane} label="Type" value={pkg.region === "international" ? "International" : "Domestic"} />
              <Stat icon={Star} label="Rating" value={`${Number(pkg.rating).toFixed(1)} / 5`} />
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-card p-6 md:p-8">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-gold">
                <Sparkles className="h-3.5 w-3.5" /> Tour highlights
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {totalHighlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-foreground/5 text-foreground/70"><Check className="h-3 w-3" /></span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Itinerary */}
          <section id="itinerary" className="scroll-mt-24">
            <p className="eyebrow">Day-by-day Itinerary</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">Every day, thoughtfully planned.</h2>
            <p className="mt-3 text-muted-foreground">Tap any day to expand. The first day is open by default.</p>

            <ol className="mt-8 space-y-3">
              {itinerary.map((d, i) => <DayItem key={d.day} day={d} defaultOpen={i === 0} isLast={i === itinerary.length - 1} />)}
            </ol>
          </section>

          {/* Inclusions / Exclusions */}
          <section id="inclusions" className="scroll-mt-24">
            <p className="eyebrow">Inclusions & Exclusions</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">What's covered, what's not.</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">Included</p>
                <ul className="mt-5 space-y-4">
                  {INCLUSIONS.map((i, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-foreground/85">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"><i.icon className="h-4 w-4" /></span>
                      <span>{i.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-rose-700">Not included</p>
                <ul className="mt-5 space-y-3">
                  {EXCLUSIONS.map((e, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-foreground/85">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-700"><X className="h-3 w-3" /></span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Hotels */}
          <section id="hotels" className="scroll-mt-24">
            <p className="eyebrow">Where you'll stay</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">Handpicked hotels in {pkg.destination}.</h2>
            <p className="mt-3 text-muted-foreground">
              Specific hotel names are confirmed at the time of booking based on availability and your preferences. Here's a sense of the category and style we book.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { tier: "Standard", desc: "Well-rated 3★ stays with breakfast, central locations." },
                { tier: "Deluxe (default)", desc: "Hand-picked 4★ properties - the sweet spot for most travellers." },
                { tier: "Premium", desc: "5★ international brands and boutique luxury - upgrade on request." },
                { tier: "Heritage / Boutique", desc: "Character-rich stays for travellers who collect places, not points." },
              ].map((h) => (
                <div key={h.tier} className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/60">{h.tier}</p>
                  <p className="mt-2 text-foreground/85">{h.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section id="faqs" className="scroll-mt-24">
            <p className="eyebrow">Frequently Asked</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">Things travellers ask us.</h2>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
              {FAQS.map((f, i) => <Faq key={i} q={f.q} a={f.a} />)}
            </div>
          </section>
        </div>

        {/* Booking sidebar */}
        <aside className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
              <div className="bg-gradient-to-br from-amber-50 to-ivory p-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">Starting price</p>
                <p className="mt-1 font-display text-4xl text-royal-deep">
                  ₹{pkg.price.toLocaleString("en-IN")}
                  <span className="text-base font-sans text-muted-foreground"> / person</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Twin sharing · taxes included · ex-India</p>
              </div>
              <div className="space-y-3 p-6">
                <Link
                  to="/contact"
                  search={{ pkg: pkg.slug } as never}
                  className="block rounded-full bg-foreground py-3.5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-foreground/90"
                >
                  Customise & enquire
                </Link>
                <a
                  href="https://wa.me/917285064444"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-emerald-600 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp +91 72850 64444
                </a>
                <a
                  href="tel:+917285064444"
                  className="flex items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
                >
                  <Phone className="h-4 w-4" /> Call our travel desk
                </a>

                <div className="mt-4 space-y-2 rounded-2xl bg-muted/40 p-4 text-sm">
                  <Row icon={CreditCard} label="Pay 25% to block, balance later" />
                  <Row icon={Shield} label="Free cancellation up to 30 days" />
                  <Row icon={Users} label="Solo, couple, family, group" />
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Prices indicative. Final quote depends on travel date, hotel category and group size.
            </p>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-border bg-ivory/50">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
            <p className="eyebrow">You might also like</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">More {pkg.region === "international" ? "international" : "Indian"} getaways.</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r: any, i: number) => <PackageCard key={r.id} p={r} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function SectionNav() {
  const items = [
    { id: "overview", l: "Overview" },
    { id: "itinerary", l: "Itinerary" },
    { id: "inclusions", l: "Inclusions" },
    { id: "hotels", l: "Hotels" },
    { id: "faqs", l: "FAQs" },
  ];
  return (
    <div className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center gap-1 overflow-x-auto px-6 md:px-10">
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            className="whitespace-nowrap border-b-2 border-transparent px-3 py-4 text-sm font-medium text-muted-foreground transition hover:border-foreground hover:text-foreground"
          >
            {i.l}
          </a>
        ))}
      </div>
    </div>
  );
}

function DayItem({ day, defaultOpen, isLast }: { day: ItineraryDay; defaultOpen?: boolean; isLast?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <li className="relative">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-6"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-foreground text-cream">
            <div className="text-center leading-none">
              <div className="text-[9px] uppercase tracking-widest opacity-70">Day</div>
              <div className="text-base font-semibold">{day.day}</div>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-display text-xl text-royal-deep md:text-2xl">{day.title}</p>
            {!open && <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{day.description}</p>}
          </div>
          <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="border-t border-border px-5 pb-6 pt-4 text-foreground/80 md:px-6">
            <p>{day.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Pill icon={Hotel} label="Hotel stay" />
              <Pill icon={Utensils} label="Breakfast" />
              <Pill icon={Car} label="Private transfers" />
              {isLast && <Pill icon={Plane} label="Departure transfer" />}
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium text-foreground">{q}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-6 pb-5 text-muted-foreground">{a}</div>}
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <p className="mt-1 font-medium text-foreground">{value}</p>
    </div>
  );
}

function Row({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center gap-2 text-foreground/80">
      <Icon className="h-4 w-4 text-foreground/60" />
      <span>{label}</span>
    </div>
  );
}

function Pill({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1 text-foreground/75">
      <Icon className="h-3 w-3" /> {label}
    </span>
  );
}
