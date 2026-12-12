import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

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
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative min-w-0">
      <Link to="/packages/$slug" params={{ slug: p.slug }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
          <img
            src={p.hero_image}
            alt={`${p.destination} - ${p.title}`}
            loading={index < 4 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          {p.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-soft">
              Traveller favourite
            </span>
          )}
        </div>

        <div className="pt-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground">
              {p.destination} <span className="font-normal text-muted-foreground">·</span> {p.title.split(" ").slice(0, 5).join(" ")}
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground" aria-label={`Rated ${p.rating.toFixed(1)} out of 5`}>
              <Star className="h-3.5 w-3.5 fill-current text-gold" /> {p.rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{p.nights} nights · {p.days} days · Hotels & transfers</p>
          <p className="mt-2 text-sm text-foreground">
            <span className="font-semibold">₹{p.price.toLocaleString("en-IN")}</span>
            <span className="text-muted-foreground"> / person</span>
          </p>
        </div>
      </Link>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={saved ? "Remove from saved trips" : "Save trip"}
        aria-pressed={saved}
        onClick={() => setSaved((value) => !value)}
        className="absolute right-3 top-3 z-10 rounded-full bg-background/95 text-foreground shadow-soft hover:bg-background"
      >
        <Heart className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />
      </Button>
    </article>
  );
}