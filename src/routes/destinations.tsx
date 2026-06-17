import { createFileRoute, Link } from "@tanstack/react-router";
import { listDestinations } from "@/lib/site.functions";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations - Curated Escapes for Indian Travellers" },
      { name: "description", content: "From Kashmir's meadows to Bali's beaches - explore every destination Endless Trips designs for Indian travellers." },
      { property: "og:title", content: "Destinations - Curated Escapes for Indian Travellers" },
      { property: "og:description", content: "From Kashmir's meadows to Bali's beaches - explore every destination Endless Trips designs for Indian travellers." },
      { property: "og:url", content: `${SITE}/destinations` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/destinations` }],
  }),
  loader: async () => ({ destinations: await listDestinations() }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const { destinations } = Route.useLoaderData();
  const india = destinations.filter((d: any) => d.region === "domestic");
  const world = destinations.filter((d: any) => d.region === "international");
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
      <span className="eyebrow">An Atlas of Wonders</span>
      <div className="mt-3 gold-rule" />
      <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-royal-deep md:text-7xl text-balance">
        Our Destinations - Hand-picked Escapes Across the World
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        From Himalayan retreats to European castles - every destination, lovingly curated for Indian travellers.
      </p>
      <Group title="Within India" items={india} />
      <Group title="Across the world" items={world} />
    </div>
  );
}

function Group({ title, items }: { title: string; items: { destination: string; hero_image: string; from: number; count: number }[] }) {
  return (
    <section className="mt-24">
      <div className="flex items-end justify-between border-b border-border pb-4">
        <h2 className="font-display text-4xl">{title}</h2>
        <span className="eyebrow">{items.length} destinations</span>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((d: any) => (
          <Link key={d.destination} to="/packages" className="group block overflow-hidden rounded-2xl shadow-luxe">
            <div className="relative aspect-[3/4] overflow-hidden bg-muted">
              <img src={d.hero_image} alt={`${d.destination} holiday destination`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-deep/85 via-royal-deep/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                <h3 className="font-display text-2xl font-semibold drop-shadow">{d.destination}</h3>
                <p className="text-xs text-gold">{d.count} itinerar{d.count > 1 ? "ies" : "y"} · from ₹{d.from.toLocaleString("en-IN")}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
