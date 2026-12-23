import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { useState } from "react";

export type PackageRow = {
  id: string;
  slug: string;
  title: string;
  destination: string;
  region: string;
  days: number;
  nights: number;
  price: number;
  rating: number | null;
  hero_image: string;
  featured?: boolean | null;
};

export function PackageCard({
  p,
  index = 0,
}: {
  p: PackageRow;
  index?: number;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative min-w-0">
      <Link to="/packages/$slug" params={{ slug: p.slug }} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
          <img
            src={p.hero_image}
            alt={`${p.destination} - ${p.title}`}
            loading={index < 4 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"
          />

          {p.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-brass px-3 py-1 text-xs font-semibold text-ivory">
              Traveller favourite
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
            <h3 className="line-clamp-2 font-display text-lg font-light leading-snug text-cream">
              {p.destination}
            </h3>
            <p className="mt-0.5 text-sm text-cream/70">
              {p.title.split(" ").slice(0, 5).join(" ")}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3">
          <div>
            <p className="text-sm text-muted-foreground">
              {p.nights} nights &middot; {p.days} days
            </p>
            <p className="mt-0.5 text-sm text-foreground">
              <span className="font-semibold">
                ₹{p.price.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground"> / person</span>
            </p>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground"
            aria-label={`Rated ${(p.rating ?? 0).toFixed(1)} out of 5`}
          >
            <Star className="h-3.5 w-3.5 fill-current text-brass" />
            {(p.rating ?? 0).toFixed(1)}
          </span>
        </div>
      </Link>

      <button
        type="button"
        aria-label={saved ? "Remove from saved trips" : "Save trip"}
        aria-pressed={saved}
        onClick={() => setSaved((v) => !v)}
        className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-foreground shadow-soft backdrop-blur-sm transition hover:bg-cream"
      >
        <Heart
          className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`}
        />
      </button>
    </article>
  );
}
