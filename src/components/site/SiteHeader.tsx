import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/logo.webp.asset.json";

const links = [
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Experiences" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] max-w-[1400px] items-center justify-between gap-5 px-5 md:px-10">
        <Link to="/" aria-label="Endless Trips home" onClick={() => setOpen(false)} className="flex shrink-0 items-center">
          <img src={logoAsset.url} alt="Endless Trips" className="h-10 w-auto object-contain" loading="eager" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "py-2 text-sm font-semibold text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="h-11 rounded-full px-5">
            <Link to="/contact">Plan a trip</Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border/70 py-3.5 text-base font-medium text-foreground last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="mt-3 h-11 w-full rounded-full">
            <Link to="/contact" onClick={() => setOpen(false)}>Plan a trip</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}