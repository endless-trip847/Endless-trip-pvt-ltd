import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";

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
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
        <img
          src={p.hero_image}
          alt={p.title}
          loading={index < 4 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {p.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-soft">
            Guest favourite
          </span>
        )}
        <button
          aria-label="Save"
          onClick={(e) => e.preventDefault()}
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/20 text-white backdrop-blur transition hover:bg-black/40"
        >
          <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor"><path d="M16 28C7-3 28-3 16 9 4-3 25-3 16 28z" stroke="white" strokeWidth="2" fill="rgba(0,0,0,0.3)"/></svg>
        </button>
      </div>

      <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-[15px] font-semibold tracking-tight text-foreground">
            {p.destination} · {p.title.split(" ").slice(0, 5).join(" ")}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-foreground">
            <Star className="h-3.5 w-3.5 fill-current" /> {p.rating.toFixed(2)}
          </span>
        </div>
        <p className="mt-0.5 text-[14px] text-muted-foreground">{p.nights} nights · {p.days} days · Hotels & transfers</p>
        <p className="mt-1.5 text-[14px] text-foreground">
          <span className="font-semibold">₹{p.price.toLocaleString("en-IN")}</span>
          <span className="text-muted-foreground"> / person</span>
        </p>
      </div>
    </Link>
  );
}
