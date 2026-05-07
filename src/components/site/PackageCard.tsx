import { Link } from "@tanstack/react-router";

export type PackageRow = {
  id: string;
  slug: string;
  title: string;
  destination: string;
  region: string;
  days: number;
  nights: number;
  price: number;
  rating: number;
  hero_image: string;
  featured?: boolean;
};

export function PackageCard({ p, index = 0 }: { p: PackageRow; index?: number }) {
  return (
    <Link
      to="/packages/$slug"
      params={{ slug: p.slug }}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={p.hero_image}
          alt={p.title}
          loading={index < 4 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-cream">
          <span className="eyebrow text-cream/80">{p.destination}</span>
          {p.featured && (
            <span className="rounded-full bg-cream px-2 py-1 text-[10px] font-medium uppercase tracking-widest text-ink">
              Featured
            </span>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl leading-tight tracking-tight text-balance">
          {p.title}
        </h3>
        <span className="shrink-0 font-display text-lg text-terracotta">
          ₹{p.price.toLocaleString("en-IN")}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {p.days} Days · {p.nights} Nights · ★ {p.rating.toFixed(1)}
      </p>
    </Link>
  );
}
