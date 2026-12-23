import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { buildInquiry } from "@/lib/inquiry";
import { submitInquiry } from "@/lib/site.functions";

const VIBES = [
  "Slow and unhurried",
  "Romantic",
  "Family ease",
  "Friends and celebration",
  "Discovery",
  "Not sure yet",
] as const;

const OCCASIONS = [
  "Honeymoon",
  "Anniversary",
  "Family holiday",
  "Friends trip",
  "A pause from work",
  "Just because",
] as const;

type RecommendationAskProps = {
  defaultDestination?: string;
  heading?: string;
  intro?: string;
};

export function RecommendationAsk({
  defaultDestination = "",
  heading = "Not sure what to do, or when?",
  intro = "Tell us the vibe, the occasion, who is travelling, and your dates. We will come back with our best recommendations.",
}: RecommendationAskProps) {
  const submit = useServerFn(submitInquiry);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [vibe, setVibe] = useState("");
  const [occasion, setOccasion] = useState("");
  const [flexibleDates, setFlexibleDates] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const inquiry = buildInquiry({
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      destination: String(fd.get("destination") || ""),
      travelers: Number(fd.get("travelers") || 2),
      vibe,
      occasion,
      startDate: String(fd.get("startDate") || "").trim(),
      endDate: String(fd.get("endDate") || "").trim(),
      timing: String(fd.get("timing") || "").trim(),
      note: String(fd.get("note") || "").trim(),
      flexibleDates,
      defaultDestination,
    });
    if (!inquiry.ok) {
      toast.error(inquiry.error);
      return;
    }

    setLoading(true);
    try {
      const result = await submit({ data: inquiry.payload });

      if (result.ok) {
        setDone(true);
        toast.success("Thank you. We will come back with recommendations.");
        form.reset();
        setVibe("");
        setOccasion("");
        setFlexibleDates(false);
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-border bg-ivory p-8 md:p-12">
        <p className="text-sm tracking-wide text-muted-foreground">Received</p>
        <h2 className="mt-3 font-serif text-3xl font-light text-ink md:text-4xl">
          We have the feeling of the trip.
        </h2>
        <p className="mt-4 max-w-lg text-base leading-8 text-muted-foreground">
          A travel designer will come back with recommendations — usually within
          a few hours, always within a day.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/40"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-ivory p-8 md:p-12"
    >
      <p className="text-sm tracking-wide text-muted-foreground">
        A quieter way to begin
      </p>
      <h2 className="mt-3 font-serif text-3xl font-light leading-tight text-ink md:text-4xl text-balance">
        {heading}
      </h2>
      <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
        {intro}
      </p>

      <fieldset className="mt-10">
        <legend className="text-sm font-medium text-ink">The vibe</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {VIBES.map((option) => (
            <Choice
              key={option}
              label={option}
              selected={vibe === option}
              onSelect={() => setVibe(option)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-sm font-medium text-ink">The occasion</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {OCCASIONS.map((option) => (
            <Choice
              key={option}
              label={option}
              selected={occasion === option}
              onSelect={() => setOccasion(option)}
            />
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field
          label="Who is travelling"
          name="travelers"
          type="number"
          min={1}
          max={50}
          defaultValue="2"
          required
        />
        <Field
          label="Where might you go?"
          name="destination"
          defaultValue={defaultDestination}
          placeholder="A country, a region, or leave it open"
        />
        <Field
          label="Start date"
          name="startDate"
          type="date"
          required={!flexibleDates}
        />
        <Field
          label="Return date"
          name="endDate"
          type="date"
        />
        <label className="flex items-center gap-3 sm:col-span-2">
          <input
            type="checkbox"
            checked={flexibleDates}
            onChange={(event) => setFlexibleDates(event.target.checked)}
            className="h-4 w-4 rounded border-border"
          />
          <span className="text-sm text-ink">Dates are flexible</span>
        </label>
        <Field
          label={flexibleDates ? "When are you thinking?" : "Or a rough window"}
          name="timing"
          placeholder="March, next winter, around Diwali..."
          required={flexibleDates}
        />
        <Field label="Your name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field
          label="WhatsApp"
          name="phone"
          placeholder="+91"
        />
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-ink">
          Anything else we should know
        </span>
        <textarea
          name="note"
          rows={3}
          placeholder="Pace, food, a place you already love..."
          className="w-full rounded-xl border border-border bg-cream px-4 py-3 text-base focus:border-teal/40 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-teal px-7 py-3 text-sm font-medium tracking-wide text-cream transition hover:bg-teal-deep disabled:opacity-60"
      >
        {loading ? "Sending..." : "Ask for recommendations"}
      </button>
    </form>
  );
}

function Choice({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={[
        "rounded-full px-4 py-2 text-sm transition",
        selected
          ? "bg-ink text-cream"
          : "border border-ink/15 text-ink/75 hover:border-ink/35 hover:text-ink",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function Field(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string },
) {
  const { label, name, id, ...rest } = props;
  const inputId = id ?? `ask-${name}`;
  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
      <input
        id={inputId}
        name={name}
        {...rest}
        className="w-full rounded-xl border border-border bg-cream px-4 py-3 text-base focus:border-teal/40 focus:outline-none"
      />
    </label>
  );
}
