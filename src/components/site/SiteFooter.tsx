import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import logoAsset from "@/assets/logo.webp.asset.json";

const footerLinks = [
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Holiday packages" },
  { to: "/journal", label: "Travel journal" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Get in touch" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-14 md:grid-cols-12 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link to="/" aria-label="Endless Trips home" className="inline-flex rounded bg-background p-2">
            <img src={logoAsset.url} alt="Endless Trips" className="h-10 w-auto object-contain" loading="lazy" />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-cream/75">
            Holidays shaped around the way India travels - with thoughtful details, familiar comforts and room to wander.
          </p>
          <a
            href="https://wa.me/917285064444"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase text-cream/55">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            {footerLinks.map((link) => (
              <li key={link.to}><Link to={link.to} className="transition hover:text-cream">{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase text-cream/55">Speak with a travel designer</p>
          <ul className="mt-5 space-y-4 text-sm text-cream/80">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-saffron" /><a href="tel:+917285064444" className="hover:text-cream">+91 72850 64444</a></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-saffron" /><a href="mailto:sales@endlesstrips.in" className="hover:text-cream">sales@endlesstrips.in</a></li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-saffron" /><span>Ahmedabad, Gujarat, India</span></li>
          </ul>
          <p className="mt-6 text-xs leading-6 text-cream/55">IATA approved · GST registered · Secure payments</p>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-6 py-5 text-xs text-cream/55 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Endless Trips Pvt. Ltd. All rights reserved.</p>
          <p>English (IN) · ₹ INR · Made in India</p>
        </div>
      </div>
    </footer>
  );
}