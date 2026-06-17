import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe, Search } from "lucide-react";
import logoAsset from "@/assets/logo.webp.asset.json";

const links = [
  { to: "/destinations", label: "Stays" },
  { to: "/packages", label: "Experiences" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-1.5">
          <svg viewBox="0 0 32 32" className="h-7 w-7 text-primary" fill="currentColor" aria-hidden>
            <path d="M16 1c-4 0-7 3-7 7 0 4 3 8 7 14 4-6 7-10 7-14 0-4-3-7-7-7zm0 10a3 3 0 110-6 3 3 0 010 6z"/>
          </svg>
          <span className="text-[22px] font-bold tracking-tight text-primary">endlesstrips</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 md:flex">
          <Link to="/contact" className="rounded-full px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted">
            List your trip
          </Link>
          <button className="rounded-full p-2.5 hover:bg-muted" aria-label="Language">
            <Globe className="h-4 w-4" />
          </button>
          <Link
            to="/contact"
            className="ml-1 inline-flex items-center gap-2 rounded-full border border-border bg-white px-2 py-1.5 shadow-soft hover:shadow-luxe"
          >
            <Menu className="h-4 w-4" />
            <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-white text-xs font-semibold">ET</span>
          </Link>
        </div>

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
                className="py-3 text-lg font-semibold text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
            >
              <Search className="h-4 w-4" /> Plan my trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
