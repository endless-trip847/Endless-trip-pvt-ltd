import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { z } from "zod";
import { listPackages } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";

const searchSchema = z.object({
  region: z.enum(["all", "domestic", "international"]).optional().default("all"),
});

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Holiday Packages — Custom Itineraries from India" },
      { name: "description", content: "Browse 45+ handcrafted holiday packages from India — Kashmir, Ladakh, Goa, Bali, Dubai, Switzerland, Japan and more. Starting ₹7,500." },
      { property: "og:title", content: "Holiday Packages — Custom Itineraries from India" },
      { property: "og:description", content: "Browse 45+ handcrafted holiday packages from India — Kashmir, Ladakh, Goa, Bali, Dubai, Switzerland, Japan and more. Starting ₹7,500." },
      { property: "og:url", content: `${SITE}/packages` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/packages` }],
  }),
  validateSearch: searchSchema,
  loaderDeps: ({ search: { region } }) => ({ region }),
  loader: async ({ deps }) => {
    const { rows } = await listPackages({ data: { region: deps.region === "all" ? undefined : deps.region } });
    return { packages: rows };
  },
  component: PackagesPage,
});

function PackagesPage() {
  const { packages } = Route.useLoaderData();
  const { region } = useSearch({ from: "/packages" });
  const tabs = [
    { v: "all", l: "All" },
    { v: "domestic", l: "Domestic India" },
    { v: "international", l: "International" },
  ] as const;
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
      <span className="eyebrow">All Holiday Packages</span>
      <div className="mt-3 gold-rule" />
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-royal-deep md:text-7xl text-balance">
        Find your <em className="text-gradient-gold not-italic">perfect</em> getaway.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        45+ all-inclusive packages — hotels, flights, sightseeing, transfers and Indian meals included. Every detail customizable.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-2 rounded-full bg-white p-1.5 shadow-soft md:w-fit">
        {tabs.map((t) => (
          <Link
            key={t.v}
            to="/packages"
            search={{ region: t.v }}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              region === t.v ? "bg-gradient-royal text-ivory shadow-soft" : "text-foreground/70 hover:text-royal"
            }`}
          >
            {t.l}
          </Link>
        ))}
        <span className="ml-auto px-3 text-[11px] font-semibold uppercase tracking-widest text-gold">{packages.length} itineraries</span>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
      </div>
    </div>
  );
}
