import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImg from "@/assets/about-craft.jpg";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Endless Trips - India's Travel Atelier Since 2011" },
      { name: "description", content: "Founded in Ahmedabad, Endless Trips has crafted holidays for 12,000+ Indian travellers across 75+ countries. Meet the team behind the journeys." },
      { property: "og:title", content: "About Endless Trips - India's Travel Atelier Since 2011" },
      { property: "og:description", content: "Founded in Ahmedabad, Endless Trips has crafted holidays for 12,000+ Indian travellers across 75+ countries. Meet the team behind the journeys." },
      { property: "og:url", content: `${SITE}/about` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1400px] px-6 pt-20 pb-12 md:px-10 md:pt-28">
        <p className="eyebrow">Colophon</p>
        <h1 className="mt-4 max-w-5xl font-display text-6xl leading-[0.95] tracking-tight md:text-[8rem] text-balance">
          About Endless Trips - Curating Journeys for the Indian Traveller
        </h1>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <img src={aboutImg} alt="Hands holding a vintage map of India and a compass" className="aspect-[4/5] w-full object-cover" loading="lazy" />
        </div>
        <div className="md:col-span-6 md:pl-8">
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">From Ahmedabad to the world.</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>Endless Trips Pvt. Ltd. began in 2011 with a small office, a single rotary phone, and one belief - that an Indian traveller deserves the same care abroad as at home.</p>
            <p>Two decades later we have curated journeys for over twelve thousand families across more than seventy-five countries, with deep specialisation in Goa, Kashmir, Ladakh, Dubai, Bali and Switzerland.</p>
            <p>Every itinerary is still hand-built. Not by an algorithm - by an advisor who has walked the streets, tasted the food, and slept in the rooms.</p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-[1400px] gap-y-12 px-6 py-24 md:grid-cols-4 md:px-10">
          {[["75+", "Countries"], ["12,000+", "Travellers"], ["20+", "Years"], ["50+", "Awards & mentions"]].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-6xl text-cream">{n}</p>
              <p className="eyebrow mt-2 text-cream/60">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
        <p className="eyebrow">The atelier</p>
        <h2 className="mt-3 font-display text-5xl md:text-7xl">Meet the team.</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {[
            { n: "Ankit Singh Mandloi", r: "Founder & CEO", b: "Twenty years on the road. Knows every gulley of Old Goa and every gondolier in Venice." },
            { n: "Ragini Thakur", r: "Director & Co-Founder", b: "Logistics whisperer. Will get your visa stamped, your meal jain, and your suitcase upgraded." },
          ].map((m) => (
            <div key={m.n} className="border-t border-border pt-6">
              <h3 className="font-display text-3xl">{m.n}</h3>
              <p className="eyebrow mt-2">{m.r}</p>
              <p className="mt-3 text-muted-foreground">{m.b}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-10">
          <h2 className="font-display text-4xl md:text-5xl">Shall we begin?</h2>
          <Link to="/contact" className="rounded-full bg-ink px-8 py-3 text-xs uppercase tracking-[0.2em] text-cream">Plan a trip</Link>
        </div>
      </section>
    </>
  );
}
