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
  // fake "original" price for the discount badge feel (works on Indian audiences)
  const original = Math.round((p.price * 1.22) / 100) * 100;
  const save = original - p.price;

  return (
    <Link
      to="/packages/$slug"
      params={{ slug: p.slug }}
      className="luxe-card group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.hero_image}
          alt={p.title}
          loading={index < 4 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal-deep/80 via-royal-deep/0 to-transparent" />

        {/* destination chip */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-royal-deep shadow-soft">
            {p.destination}
          </span>
          {p.featured && (
            <span className="rounded-full bg-gradient-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-soft">
              ★ Bestseller
            </span>
          )}
        </div>

        {/* save badge */}
        <div className="absolute right-4 top-4 rounded-full bg-gradient-gold px-3 py-1 text-[11px] font-bold text-royal-deep shadow-gold">
          Save ₹{save.toLocaleString("en-IN")}
        </div>

        {/* duration ribbon */}
        <div className="absolute bottom-4 left-4 rounded-md bg-royal-deep/85 px-3 py-1.5 text-xs font-medium text-ivory backdrop-blur-sm">
          {p.nights}N / {p.days}D
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl leading-snug tracking-tight text-balance text-royal-deep group-hover:text-royal">
          {p.title}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-saffron">
            ★ {p.rating.toFixed(1)}
          </span>
          <span>· Hotels, Sightseeing & Transfers included</span>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-border pt-4">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Starting from</p>
            <p className="mt-0.5 flex items-baseline gap-2">
              <span className="text-xs text-muted-foreground line-through">₹{original.toLocaleString("en-IN")}</span>
              <span className="font-display text-2xl font-bold text-royal-deep">
                ₹{p.price.toLocaleString("en-IN")}
              </span>
            </p>
            <p className="text-[10px] text-muted-foreground">per person on twin sharing</p>
          </div>
          <span className="rounded-full bg-royal px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-ivory shine">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
