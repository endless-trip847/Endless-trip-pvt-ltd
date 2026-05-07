import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { z } from "zod";
import { listPackages } from "@/server/site.functions";
import { PackageCard } from "@/components/site/PackageCard";

const searchSchema = z.object({
  region: z.enum(["all", "domestic", "international"]).optional().default("all"),
});

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "All Travel Packages — Domestic & International | Endless Trips" },
      { name: "description", content: "Browse 45+ handcrafted holiday packages from India — Kashmir, Ladakh, Goa, Bali, Dubai, Switzerland, Japan and more. Starting ₹7,500." },
    ],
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
      <p className="eyebrow">The Atlas</p>
      <h1 className="mt-4 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight md:text-8xl text-balance">
        Forty-five ways to wander.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        Each itinerary is a starting point — every detail can be reshaped to your taste, pace and budget.
      </p>

      <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-border pb-2">
        {tabs.map((t) => (
          <Link
            key={t.v}
            to="/packages"
            search={{ region: t.v }}
            className={`rounded-full px-5 py-2 text-sm transition ${
              region === t.v ? "bg-ink text-cream" : "text-foreground/70 hover:text-foreground"
            }`}
          >
            {t.l}
          </Link>
        ))}
        <span className="ml-auto eyebrow">{packages.length} itineraries</span>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
      </div>
    </div>
  );
}
