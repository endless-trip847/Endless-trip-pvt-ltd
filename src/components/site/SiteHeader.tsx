import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoSrc from "@/assets/logo.webp";

const links = [
  { to: "/destinations", label: "Destinations" },
  { to: "/journeys", label: "Journeys" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const id = window.setInterval(onScroll, 120);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(id);
    };
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-cream/95 shadow-soft backdrop-blur-md"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex min-h-[72px] max-w-[1400px] items-center justify-between gap-5 px-5 md:px-10">
        <Link
          to="/"
          aria-label="Endless Trips home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src={logoSrc}
            alt="Endless Trips"
            className={[
              "h-14 w-auto object-contain transition duration-300 md:h-[4.25rem]",
              scrolled ? "" : "brightness-0 invert",
            ].join(" ")}
            loading="eager"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={[
                "py-2 text-sm font-medium transition-colors",
                scrolled
                  ? "text-foreground/75 hover:text-primary"
                  : "text-cream/80 hover:text-cream",
              ].join(" ")}
              activeProps={{
                className: scrolled
                  ? "py-2 text-sm font-semibold text-primary"
                  : "py-2 text-sm font-semibold text-cream",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className={[
            "hidden h-10 items-center rounded-full px-5 text-sm font-semibold transition-colors md:inline-flex",
            scrolled
              ? "bg-primary text-primary-foreground hover:bg-teal-soft"
              : "bg-cream/15 text-cream backdrop-blur-sm hover:bg-cream/25",
          ].join(" ")}
        >
          Tell us the vibe
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={[
            "inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden",
            scrolled ? "text-foreground" : "text-cream",
          ].join(" ")}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border/50 bg-cream px-5 py-4 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border/50 py-3.5 text-base font-medium text-foreground last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
          >
            Tell us the vibe
          </Link>
        </nav>
      )}
    </header>
  );
}
