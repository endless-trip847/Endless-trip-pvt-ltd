import { SITE } from "@/lib/site";

const FACTS = [
  { label: "Studio", value: "Ahmedabad, since 2011" },
  { label: "Travellers", value: "12,000+ families" },
  { label: "Hours", value: SITE.hours },
] as const;

export function InquiryTrust() {
  return (
    <div className="rounded-2xl bg-teal p-6 text-cream md:p-8">
      <p className="text-sm tracking-wide text-brass-light">Why people write to us</p>
      <p className="mt-3 font-serif text-2xl font-light leading-snug">
        A named studio, a real phone, and a planner who replies.
      </p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {FACTS.map((fact) => (
          <div key={fact.label}>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-brass-light">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm text-cream/85">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm leading-6 text-cream/70">
        {SITE.legalName}
        <br />
        {SITE.address}
      </p>
      <a
        href={SITE.instagramHref}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block text-sm text-brass-light underline-offset-4 hover:underline"
      >
        Recent journeys on Instagram {SITE.instagramHandle}
      </a>
    </div>
  );
}
