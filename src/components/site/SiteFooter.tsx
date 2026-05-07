import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-ink text-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow text-cream/60">Endless Trips Pvt. Ltd.</p>
          <h2 className="mt-4 font-display text-5xl text-cream md:text-6xl">
            The world,<br />gently curated.
          </h2>
          <p className="mt-6 max-w-md text-cream/70">
            Crafting unforgettable journeys for Indian travellers across 75+ countries since 2011.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-cream/60">Explore</p>
          <ul className="mt-4 space-y-2 font-display text-xl">
            <li><Link to="/destinations" className="hover:text-ochre">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-ochre">Packages</Link></li>
            <li><Link to="/journal" className="hover:text-ochre">Journal</Link></li>
            <li><Link to="/about" className="hover:text-ochre">About</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-cream/60">Contact</p>
          <ul className="mt-4 space-y-3 text-cream/80">
            <li><a href="tel:+917285064444" className="hover:text-ochre">+91 72850 64444</a></li>
            <li><a href="mailto:sales@endlesstrips.in" className="hover:text-ochre">sales@endlesstrips.in</a></li>
            <li>Ahmedabad · Gujarat · India</li>
            <li><a href="https://wa.me/917285064444" className="hover:text-ochre">WhatsApp →</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-cream/50 md:flex-row md:items-center md:px-10">
          <p>© {new Date().getFullYear()} Endless Trips Pvt. Ltd. All rights reserved.</p>
          <p className="eyebrow">IATA · GST 24XXXXX · Made in India</p>
        </div>
      </div>
    </footer>
  );
}
