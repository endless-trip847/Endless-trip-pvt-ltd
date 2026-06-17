import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { submitInquiry } from "@/lib/site.functions";
import { toast } from "sonner";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Endless Trips - Plan Your Custom Holiday" },
      { name: "description", content: "Tell us where you'd like to go. Our travel designers will craft a personalised itinerary within 24 hours. WhatsApp +91 72850 64444." },
      { property: "og:title", content: "Contact Endless Trips - Plan Your Custom Holiday" },
      { property: "og:description", content: "Tell us where you'd like to go. Our travel designers will craft a personalised itinerary within 24 hours. WhatsApp +91 72850 64444." },
      { property: "og:url", content: `${SITE}/contact` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
  }),
  validateSearch: z.object({ pkg: z.string().optional() }),
  component: ContactPage,
});

function ContactPage() {
  const { pkg } = useSearch({ from: "/contact" });
  const submit = useServerFn(submitInquiry);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      destination: String(fd.get("destination") || ""),
      travelers: Number(fd.get("travelers") || 2),
      budget: String(fd.get("budget") || ""),
      travel_date: String(fd.get("travel_date") || ""),
      message: String(fd.get("message") || ""),
    };
    setLoading(true);
    try {
      const r = await submit({ data: payload });
      if (r.ok) {
        toast.success("Thank you - we'll be in touch within 24 hours.");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error(r.error || "Something went wrong");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
      <div className="grid gap-16 md:grid-cols-12">
        <aside className="md:col-span-5">
          <p className="eyebrow">Correspondence</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">
            Contact Endless Trips - Plan Your Next Journey
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Share a few details and one of our travel designers will respond - usually within a few hours, always within a day.
          </p>
          <dl className="mt-12 space-y-6 border-t border-border pt-8">
            <Item k="Phone & WhatsApp" v="+91 72850 64444" href="tel:+917285064444" />
            <Item k="Email" v="sales@endlesstrips.in" href="mailto:sales@endlesstrips.in" />
            <Item k="Studio" v="Ahmedabad, Gujarat, India" />
            <Item k="Hours" v="Mon - Sat · 10:00 to 19:30 IST" />
          </dl>
        </aside>

        <form onSubmit={onSubmit} className="space-y-6 border border-border bg-card p-8 md:col-span-7 md:p-12">
          {pkg && (
            <p className="rounded-md bg-sand px-4 py-2 text-sm">Enquiring about: <strong>{pkg}</strong></p>
          )}
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone (with country code)" name="phone" placeholder="+91" />
            <Field label="Travelling to" name="destination" defaultValue={pkg} placeholder="Bali, Switzerland…" />
            <Field label="Travel dates" name="travel_date" type="date" />
            <Field label="Number of travellers" name="travelers" type="number" defaultValue="2" min={1} />
          </div>
          <div>
            <label htmlFor="contact-budget" className="eyebrow mb-2 block">Estimated budget per person</label>
            <select id="contact-budget" name="budget" aria-label="Estimated budget per person" className="w-full border border-input bg-background px-4 py-3 text-base">
              <option value="">Select budget</option>
              <option>Under ₹50,000</option>
              <option>₹50,000 – ₹1,00,000</option>
              <option>₹1,00,000 – ₹2,00,000</option>
              <option>₹2,00,000+</option>
              <option>Flexible</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="eyebrow mb-2 block">Tell us more</label>
            <textarea id="contact-message" name="message" rows={5} aria-label="Tell us more about your trip" placeholder="Honeymoon, family, dietary needs, preferred pace…" className="w-full border border-input bg-background px-4 py-3 text-base" />
          </div>
          <button disabled={loading} className="w-full rounded-full bg-ink py-4 text-xs uppercase tracking-[0.25em] text-cream disabled:opacity-60">
            {loading ? "Sending…" : "Send enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, name, id, ...rest } = props;
  const inputId = id ?? `contact-${name}`;
  return (
    <div>
      <label htmlFor={inputId} className="eyebrow mb-2 block">{label}{rest.required && " *"}</label>
      <input id={inputId} name={name} aria-label={label} {...rest} className="w-full border border-input bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}

function Item({ k, v, href }: { k: string; v: string; href?: string }) {
  return (
    <div>
      <dt className="eyebrow">{k}</dt>
      <dd className="mt-1 font-display text-2xl">{href ? <a href={href} className="hover:text-terracotta">{v}</a> : v}</dd>
    </div>
  );
}
