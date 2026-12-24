import { Link } from "@tanstack/react-router";
import { Building2, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import logoSrc from "@/assets/logo.webp";
import { PhoneDisplay } from "@/components/site/PhoneDisplay";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { SITE } from "@/lib/site";

const footerLinks = [
  { to: "/destinations", label: "Destinations" },
  { to: "/journeys", label: "Journeys" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const policyLinks = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/cancellation", label: "Cancellation" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-teal text-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-14 md:grid-cols-12 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link
            to="/"
            aria-label="Endless Trips home"
            className="inline-flex rounded-md bg-cream/10 p-2"
          >
            <img
              src={logoSrc}
              alt="Endless Trips"
              className="h-10 w-auto object-contain brightness-0 invert"
              loading="lazy"
            />
          </Link>
          <p className="mt-5 max-w-md font-serif text-base leading-7 text-cream/70">
            Luxury holidays shaped by insider knowledge, cinematic destinations
            and meticulous craft.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-brass-light"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={SITE.instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Endless Trips on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition hover:border-cream/50 hover:bg-cream/10"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-cream/50">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/75">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cream"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-cream/50">Speak with a travel designer</p>
          <ul className="mt-5 space-y-4 text-sm text-cream/75">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-brass" />
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-cream">
                <PhoneDisplay />
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-brass" />
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-cream"
              >
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a
                href={SITE.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="leading-6 hover:text-cream"
              >
                {SITE.address}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-brass" />
              <span>{SITE.hours}</span>
            </li>
            <li className="flex items-center gap-3">
              <Building2 className="h-4 w-4 shrink-0 text-brass" />
              <span>{SITE.legalName}</span>
            </li>
            <li className="flex items-center gap-3">
              <Instagram className="h-4 w-4 shrink-0 text-brass" />
              <a
                href={SITE.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cream"
              >
                {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-6 py-5 text-xs text-cream/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            &copy; {new Date().getFullYear()} Endless Trips Pvt. Ltd. All rights
            reserved.
          </p>
          <p className="flex flex-wrap gap-4">
            {policyLinks.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-cream">
                {link.label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
