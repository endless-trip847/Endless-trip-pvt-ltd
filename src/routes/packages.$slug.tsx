import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPackage } from "@/lib/site.functions";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/packages/$slug")({
  loader: async ({ params }) => {
    const pkg = await getPackage({ data: { slug: params.slug } });
    if (!pkg) throw notFound();
    return { pkg };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Package | Endless Trips" }] };
    const p = loaderData.pkg;
    const url = `${SITE}/packages/${params.slug}`;
    const shortTitle = `${p.title} - ${p.days}D/${p.nights}N | Endless Trips`;
    const title = shortTitle.length <= 60 ? shortTitle : `${p.title} | Endless Trips`.slice(0, 60);
    const desc = `${p.title}: ${p.days} days in ${p.destination} from ₹${p.price.toLocaleString("en-IN")}. Customisable, veg-friendly, made for Indian travellers.`;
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
              "@type": "Offer",
              url,
              priceCurrency: "INR",
              price: p.price,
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

function PackageDetail() {
  const { pkg } = Route.useLoaderData();
  return (
    <article>
      <header className="relative">
        <div className="relative h-[70vh] overflow-hidden">
          <img src={pkg.hero_image} alt={pkg.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-12 md:pb-20">
            <div className="mx-auto max-w-[1400px] text-cream">
              <p className="eyebrow text-cream/70">{pkg.region === "international" ? "International" : "Domestic India"} · {pkg.destination}</p>
              <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight text-cream md:text-8xl text-balance">{pkg.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-cream/80">
                <span>{pkg.days} Days · {pkg.nights} Nights</span>
                <span>★ {Number(pkg.rating).toFixed(1)}</span>
                <span className="font-display text-2xl text-cream">From ₹{pkg.price.toLocaleString("en-IN")}<span className="text-sm text-cream/60"> /person</span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="eyebrow">Overview</p>
          <h2 className="mt-3 font-display text-4xl leading-tight">A {pkg.days}-day window into {pkg.destination}.</h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            {pkg.summary ?? `Our ${pkg.title} itinerary balances the must-see icons of ${pkg.destination} with quiet hours away from the crowds. Hand-picked stays, private transfers, and an Indian-friendly food plan throughout.`}
          </p>

          <h3 className="mt-16 font-display text-3xl">What's included</h3>
          <ul className="mt-6 grid gap-3 text-foreground/80 sm:grid-cols-2">
            {["Handpicked 4★/5★ stays", "Airport transfers in private vehicle", "Daily breakfast (veg/Jain available)", "All sightseeing & permits", "24×7 WhatsApp support", "GST included"].map((x) => (
              <li key={x} className="flex gap-2"><span className="text-terracotta">●</span>{x}</li>
            ))}
          </ul>
        </div>

        <aside className="md:col-span-5 md:sticky md:top-28 self-start">
          <div className="border border-border bg-card p-8">
            <p className="eyebrow">Reserve this itinerary</p>
            <p className="mt-3 font-display text-4xl">₹{pkg.price.toLocaleString("en-IN")}<span className="text-base text-muted-foreground"> /person</span></p>
            <p className="mt-1 text-sm text-muted-foreground">Twin sharing · taxes included</p>
            <Link
              to="/contact"
              search={{ pkg: pkg.slug } as never}
              className="mt-6 block rounded-full bg-ink py-3 text-center text-xs uppercase tracking-[0.2em] text-cream"
            >
              Customise & enquire
            </Link>
            <a href="https://wa.me/917285064444" className="mt-3 block rounded-full border border-ink py-3 text-center text-xs uppercase tracking-[0.2em]">
              WhatsApp us
            </a>
            <hr className="my-6 border-border" />
            <dl className="space-y-2 text-sm">
              <Row k="Duration" v={`${pkg.days} Days · ${pkg.nights} Nights`} />
              <Row k="Destination" v={pkg.destination} />
              <Row k="Type" v={pkg.region === "international" ? "International" : "Domestic"} />
              <Row k="Rating" v={`★ ${Number(pkg.rating).toFixed(1)}`} />
            </dl>
          </div>
        </aside>
      </div>
    </article>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between border-b border-border/60 pb-2">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}
