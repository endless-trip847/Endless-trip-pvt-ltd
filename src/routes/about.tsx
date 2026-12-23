import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImg from "@/assets/about-craft.jpg";
import ankitImg from "@/assets/team/ankit-singh.jpg";
import raginiImg from "@/assets/team/ragini-thakur.jpg";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Endless Trips — India's Travel Atelier Since 2011",
      description:
        "Founded in Ahmedabad, Endless Trips has crafted holidays for 12,000+ Indian travellers across 75+ countries. Meet the team behind the journeys.",
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-teal pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">Colophon</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-light leading-[0.95] tracking-tight text-cream md:text-[7rem] text-balance">
            The atelier behind{" "}
            <em className="font-serif italic font-light">your journey</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-6">
          <img src={aboutImg} alt="Hands holding a vintage map of India and a compass" className="aspect-[4/5] w-full rounded-2xl object-cover" loading="lazy" />
        </div>
        <div className="md:col-span-6 md:pl-8">
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">
            From Ahmedabad to <em className="font-serif italic">the world</em>.
          </h2>
          <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-foreground/80">
            <p>
              Endless Trips Pvt. Ltd. began in 2011 with a small office, a single rotary phone, and one
              belief — that an Indian traveller deserves the same care abroad as at home.
            </p>
            <p>
              Two decades later we have curated journeys for over twelve thousand families across more than
              seventy-five countries, with deep specialisation in Switzerland, Italy, France, Greece,
              Turkey, Kashmir, Ladakh and Bali.
            </p>
            <p>
              Every itinerary is still hand-built. Not by an algorithm — by an advisor who has walked
              the streets, tasted the food, and slept in the rooms.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-teal text-cream">
        <div className="mx-auto grid max-w-[1400px] gap-y-12 px-6 py-24 md:grid-cols-4 md:px-10 md:py-28">
          {([["75+", "Countries"], ["12,000+", "Travellers"], ["20+", "Years"], ["50+", "Awards & mentions"]] as const).map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-6xl font-light text-cream">{n}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-brass-light">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-28">
        <p className="eyebrow">The atelier</p>
        <h2 className="mt-3 font-display text-4xl font-light md:text-6xl">
          Meet <em className="font-serif italic">the team</em>.
        </h2>
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {[
            {
              n: "Ankit Singh",
              r: "Founder & CEO",
              b: "Twenty years on the road. Knows every gulley of Old Goa and every gondolier in Venice.",
              img: ankitImg,
              alt: "Ankit Singh on the Amalfi Coast",
            },
            {
              n: "Ragini Thakur",
              r: "Director & Co-Founder",
              b: "Logistics whisperer. Will get your visa stamped, your meal Jain, and your suitcase upgraded.",
              img: raginiImg,
              alt: "Ragini Thakur in Positano",
            },
          ].map((m) => (
            <div key={m.n} className="border-t border-border pt-8">
              <img
                src={m.img}
                alt={m.alt}
                className="mb-6 aspect-[3/4] w-full rounded-2xl object-cover object-top"
                loading="lazy"
              />
              <h3 className="font-display text-3xl font-light">{m.n}</h3>
              <p className="eyebrow mt-2">{m.r}</p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-muted-foreground">{m.b}</p>
            </div>
          ))}
        </div>

        <div className="mt-28 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-10">
          <h2 className="font-display text-4xl font-light md:text-5xl">
            Shall we <em className="font-serif italic">begin</em>?
          </h2>
          <Link to="/contact" className="rounded-full bg-teal px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-teal-deep">
            Plan a trip
          </Link>
        </div>
      </section>
    </>
  );
}
