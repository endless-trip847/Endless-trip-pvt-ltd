import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-gradient-royal text-ivory">
      {/* Trust strip */}
      <div className="border-b border-ivory/10 bg-royal-deep/40">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-8 text-center md:grid-cols-4 md:px-10">
          {[
            ["20+", "Years of Trust"],
            ["75+", "Countries Covered"],
            ["12,000+", "Happy Travellers"],
            ["4.8★", "Google Rating"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-3xl font-bold text-gold">{n}</p>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-ivory/70">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-3xl font-bold">
            Endless<span className="text-gold">Trips</span>
          </p>
          <h2 className="mt-4 font-display text-3xl text-ivory md:text-4xl">
            India's most-loved travel atelier.
          </h2>
          <p className="mt-4 max-w-md text-ivory/70">
            Honeymoons, family vacations, group tours and bespoke journeys — designed by Indians, for Indians, since 2011.
          </p>
          <a
            href="https://wa.me/917285064444"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-bold uppercase tracking-widest text-royal-deep shadow-gold"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-ivory/85">
            <li><Link to="/destinations" className="hover:text-gold">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-gold">Holiday Packages</Link></li>
            <li><Link to="/packages" search={{ region: "domestic" }} className="hover:text-gold">Domestic Tours</Link></li>
            <li><Link to="/packages" search={{ region: "international" }} className="hover:text-gold">International Tours</Link></li>
            <li><Link to="/journal" className="hover:text-gold">Travel Journal</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">Get in touch</p>
          <ul className="mt-4 space-y-3 text-ivory/85">
            <li className="flex items-start gap-2"><Phone className="mt-1 h-4 w-4 text-gold" /><a href="tel:+917285064444" className="hover:text-gold">+91 72850 64444</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-1 h-4 w-4 text-gold" /><a href="mailto:sales@endlesstrips.in" className="hover:text-gold">sales@endlesstrips.in</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 text-gold" /><span>Ahmedabad · Gujarat · India</span></li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
            {["IATA Approved", "GST Registered", "Govt. Recognized", "Secure Payments"].map((b) => (
              <span key={b} className="rounded-full border border-gold/40 bg-ivory/5 px-3 py-1 font-medium uppercase tracking-widest text-gold">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-ivory/55 md:flex-row md:items-center md:px-10">
          <p>© {new Date().getFullYear()} Endless Trips Pvt. Ltd. All rights reserved.</p>
          <p className="tracking-widest">PROUDLY MADE IN INDIA 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}
