import { createFileRoute, Link } from "@tanstack/react-router";
import { listDestinations } from "@/server/site.functions";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations We Curate — Domestic & International | Endless Trips" },
      { name: "description", content: "From Kashmir's meadows to Bali's beaches — explore every destination Endless Trips designs for Indian travellers." },
    ],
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
      <p className="eyebrow">An Atlas</p>
      <h1 className="mt-3 font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">
        Where would you like<br /><em className="text-terracotta">to disappear?</em>
      </h1>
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
          <Link key={d.destination} to="/packages" className="group">
            <div className="aspect-[3/4] overflow-hidden bg-muted">
              <img src={d.hero_image} alt={d.destination} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <h3 className="mt-3 font-display text-xl">{d.destination}</h3>
            <p className="text-sm text-muted-foreground">{d.count} itinerar{d.count > 1 ? "ies" : "y"} · from ₹{d.from.toLocaleString("en-IN")}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
