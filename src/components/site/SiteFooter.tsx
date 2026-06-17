import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Globe } from "lucide-react";
import logoAsset from "@/assets/logo.webp.asset.json";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary text-foreground">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <img
            src={logoAsset.url}
            alt="Endless Trips"
            className="h-10 w-auto object-contain"
            loading="lazy"
          />
          <p className="mt-4 max-w-md text-foreground/70">
            India's most-loved travel company. Honeymoons, family vacations, group tours and bespoke journeys — designed by Indians, for Indians, since 2011.
          </p>
          <a
            href="https://wa.me/917285064444"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-rausch-deep"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Explore</p>
          <ul className="mt-4 space-y-2.5 text-foreground/75">
            <li><Link to="/destinations" className="hover:text-primary hover:underline">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-primary hover:underline">Holiday Packages</Link></li>
            <li><Link to="/journal" className="hover:text-primary hover:underline">Travel Journal</Link></li>
            <li><Link to="/about" className="hover:text-primary hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary hover:underline">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Get in touch</p>
          <ul className="mt-4 space-y-3 text-foreground/75">
            <li className="flex items-start gap-2"><Phone className="mt-1 h-4 w-4 text-primary" /><a href="tel:+917285064444" className="hover:text-primary">+91 72850 64444</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-1 h-4 w-4 text-primary" /><a href="mailto:sales@endlesstrips.in" className="hover:text-primary">sales@endlesstrips.in</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 text-primary" /><span>Ahmedabad · Gujarat · India</span></li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
            {["IATA Approved", "GST Registered", "Govt. Recognized", "Secure Payments"].map((b) => (
              <span key={b} className="rounded-full border border-border bg-white px-3 py-1 font-semibold uppercase tracking-wider text-foreground/70">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-foreground/60 md:flex-row md:items-center md:px-10">
          <p>© {new Date().getFullYear()} Endless Trips Pvt. Ltd. · All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> English (IN) · ₹ INR · Made in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}
