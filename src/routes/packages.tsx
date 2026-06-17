import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { listPackages, submitInquiry } from "@/lib/site.functions";
import { PackageCard } from "@/components/site/PackageCard";
import { toast } from "sonner";
import { Search, Phone, MessageCircle, Sparkles, X } from "lucide-react";

const searchSchema = z.object({
  region: z.enum(["all", "domestic", "international"]).optional().default("all"),
});

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Holiday Packages - Custom Itineraries from India" },
      { name: "description", content: "Browse 45+ handcrafted holiday packages from India - Kashmir, Ladakh, Goa, Bali, Dubai, Switzerland, Japan and more. Starting ₹7,500." },
      { property: "og:title", content: "Holiday Packages - Custom Itineraries from India" },
      { property: "og:description", content: "Browse 45+ handcrafted holiday packages from India. Search any destination and we'll design your trip." },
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
  const [query, setQuery] = useState("");

  const tabs = [
    { v: "all", l: "All" },
    { v: "domestic", l: "Domestic India" },
    { v: "international", l: "International" },
  ] as const;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return packages;
    return packages.filter((p: any) =>
      p.title.toLowerCase().includes(q) ||
      p.destination.toLowerCase().includes(q)
    );
  }, [packages, query]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
      <span className="eyebrow">All Holiday Packages</span>
      <div className="mt-3 gold-rule" />
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-royal-deep md:text-7xl text-balance">
        Holiday Packages - Custom Itineraries for Every Traveller
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        45+ all-inclusive packages - hotels, flights, sightseeing, transfers and Indian meals included. Every detail customizable.
      </p>

      {/* Search bar */}
      <div className="mt-10 flex max-w-2xl items-center gap-3 rounded-full border border-border bg-white px-5 py-3 shadow-soft">
        <Search className="h-5 w-5 text-muted-foreground" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a destination - Bali, Kashmir, Switzerland..."
          aria-label="Search destinations"
          className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 rounded-full bg-white p-1.5 shadow-soft md:w-fit">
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
        <span className="ml-auto px-3 text-[11px] font-semibold uppercase tracking-widest text-gold">{filtered.length} itineraries</span>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p: any, i: number) => <PackageCard key={p.id} p={p} index={i} />)}
        </div>
      ) : (
        <SpecialCareCard query={query} />
      )}
    </div>
  );
}

function SpecialCareCard({ query }: { query: string }) {
  const submit = useServerFn(submitInquiry);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const r = await submit({
        data: {
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || ""),
          destination: query || String(fd.get("destination") || ""),
          message: `Custom request from search: "${query}". ${String(fd.get("message") || "")}`,
        },
      });
      if (r.ok) {
        setDone(true);
        toast.success("Got it! A travel designer will reach out within a few hours.");
      } else {
        toast.error(r.error || "Something went wrong");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-16 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-ivory via-white to-amber-50 shadow-soft">
      <div className="grid gap-10 p-8 md:grid-cols-5 md:p-14">
        <div className="md:col-span-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground/70">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Looks like you need special care
          </div>
          <h2 className="mt-5 font-display text-4xl leading-tight text-royal-deep md:text-5xl">
            {query ? `No ready-made trip for "${query}" yet.` : "Looking for somewhere off our map?"}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            That's actually our favourite kind of request. Tell us what you have in mind and a travel designer will craft something one-of-a-kind, usually within a few hours.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href="tel:+917285064444"
              className="flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4 transition hover:border-foreground/40 hover:shadow-soft"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-foreground text-cream">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Call us</p>
                <p className="text-base font-semibold text-foreground">+91 72850 64444</p>
              </div>
            </a>
            <a
              href="https://wa.me/917285064444"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4 transition hover:border-foreground/40 hover:shadow-soft"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Ping us on WhatsApp</p>
                <p className="text-base font-semibold text-foreground">Reply within minutes</p>
              </div>
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          {done ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-foreground/20 bg-white/60 p-12 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">✓</div>
              <h3 className="mt-5 font-display text-3xl text-royal-deep">We'll get back to you</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Your request is with our designers. Expect a personal reply on email and WhatsApp within a few hours.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-2xl bg-white p-8 shadow-soft">
              <p className="font-display text-2xl text-royal-deep">We'll get back to you</p>
              <p className="mt-1 text-sm text-muted-foreground">Quick form. No spam, ever.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Your name" required />
                <Field name="email" label="Email" type="email" required />
                <Field name="phone" label="Phone / WhatsApp" />
                <Field name="destination" label="Where to?" defaultValue={query} placeholder="Ex: Iceland, Bhutan" />
              </div>
              <label className="mt-4 block">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Tell us a bit more</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="When you'd like to travel, who's coming, what kind of vibe..."
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground/40 focus:outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-full bg-foreground py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-foreground/90 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Design my trip"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  name, label, type = "text", required, defaultValue, placeholder,
}: { name: string; label: string; type?: string; required?: boolean; defaultValue?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{label}{required && " *"}</span>
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground/40 focus:outline-none"
      />
    </label>
  );
}
