import { createFileRoute, useSearch } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { z } from "zod";
import { InquiryTrust } from "@/components/site/InquiryTrust";
import { PhoneDisplay } from "@/components/site/PhoneDisplay";
import { RecommendationAsk } from "@/components/site/RecommendationAsk";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Tell us the vibe — Recommendations from Endless Trips",
      description:
        "Not sure what to do or when? Share the vibe, occasion, people and dates. Continue on WhatsApp and Endless Trips will come back with tailor-fit recommendations.",
      path: "/contact",
    }),
  validateSearch: z.object({
    pkg: z.string().optional(),
    country: z.string().optional(),
  }),
  component: ContactPage,
});

function ContactPage() {
  const { pkg, country } = useSearch({ from: "/contact" });
  const defaultDestination = country || pkg || "";

  return (
    <div className="bg-cream">
      <section className="bg-teal pb-16 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">Begin here</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl text-balance">
            Tell us the vibe.{" "}
            <em className="font-serif italic font-light">We will recommend the journey.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
            You do not need a finished plan. Share the occasion, who is travelling,
            and your dates — we will come back with our best recommendations.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-16 md:grid-cols-12">
          <aside className="md:col-span-5">
            <dl className="space-y-8 border-t border-border pt-8">
              <Item k="Phone & WhatsApp" v={<PhoneDisplay />} href={`tel:${SITE.phoneTel}`} />
              <Item k="Email" v={SITE.email} href={`mailto:${SITE.email}`} />
              <Item k="Studio" v={SITE.address} href={SITE.mapsHref} />
              <Item k="Instagram" v={SITE.instagramHandle} href={SITE.instagramHref} />
              <Item k="Hours" v={SITE.hours} />
            </dl>

            <div className="mt-12">
              <InquiryTrust />
            </div>

            <div className="mt-8 rounded-2xl bg-teal p-8 text-cream">
              <p className="font-serif text-xl font-light leading-relaxed italic text-cream/80">
                "Every itinerary starts with a conversation. No templates, no pressure — just an honest
                chat about what excites you."
              </p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-brass-light">
                Ankit Singh, Founder
              </p>
            </div>
          </aside>

          <div className="md:col-span-7">
            <RecommendationAsk
              defaultDestination={defaultDestination}
              heading={
                defaultDestination
                  ? `Thinking of ${defaultDestination}?`
                  : "Not sure what to do, or when?"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Item({ k, v, href }: { k: string; v: ReactNode; href?: string }) {
  return (
    <div>
      <dt className="eyebrow">{k}</dt>
      <dd className="mt-1 font-display text-2xl font-light">
        {href ? (
          <a
            href={href}
            className="transition hover:text-brass"
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            {v}
          </a>
        ) : (
          v
        )}
      </dd>
    </div>
  );
}
