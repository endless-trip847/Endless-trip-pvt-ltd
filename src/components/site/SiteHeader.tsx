import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/95 backdrop-blur-md shadow-soft">
      {/* top utility strip */}
      <div className="bg-gradient-royal text-ivory">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-1.5 text-[11px] md:px-10">
          <p className="hidden tracking-wide sm:block">
            🇮🇳 Crafting unforgettable Indian holidays since 2011 · 75+ countries
          </p>
          <div className="ml-auto flex items-center gap-4">
            <a href="tel:+917285064444" className="inline-flex items-center gap-1.5 hover:text-gold">
              <Phone className="h-3 w-3" /> +91 72850 64444
            </a>
            <span className="hidden text-ivory/50 md:inline">|</span>
            <a href="https://wa.me/917285064444" className="hidden hover:text-gold md:inline">
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-3xl font-bold tracking-tight text-royal-deep">
            Endless<span className="text-gold">Trips</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative text-sm font-medium text-foreground/75 transition-colors hover:text-royal"
              activeProps={{ className: "text-royal-deep after:scale-x-100" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden rounded-full bg-gradient-gold px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-royal-deep shadow-gold transition-transform hover:-translate-y-0.5 md:inline-block shine"
        >
          Plan My Trip
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-white md:hidden">
          <nav className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 font-display text-2xl text-royal-deep"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-gradient-gold px-6 py-3 text-center text-xs font-bold uppercase tracking-widest text-royal-deep"
            >
              Plan My Trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
