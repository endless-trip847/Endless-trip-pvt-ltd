import { Mail, Phone } from "lucide-react";
import { PhoneDisplay } from "@/components/site/PhoneDisplay";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { track } from "@/lib/analytics";
import { SITE } from "@/lib/site";

export function InquiryFallback({
  title = "Prefer to talk now?",
  note = "WhatsApp or call the studio if the form is awkward, or if you already know the question.",
}: {
  title?: string;
  note?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-ivory p-6 md:p-8">
      <p className="text-sm tracking-wide text-muted-foreground">{title}</p>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">{note}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("whatsapp_clicked", { source: "inquiry_fallback" })}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-cream transition hover:bg-teal-deep"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp <PhoneDisplay />
        </a>
        <a
          href={`tel:${SITE.phoneTel}`}
          onClick={() => track("phone_clicked", { source: "inquiry_fallback" })}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-medium text-ink transition hover:border-ink/40"
        >
          <Phone className="h-4 w-4" />
          Call the studio
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-medium text-ink transition hover:border-ink/40"
        >
          <Mail className="h-4 w-4" />
          {SITE.email}
        </a>
      </div>
    </div>
  );
}
