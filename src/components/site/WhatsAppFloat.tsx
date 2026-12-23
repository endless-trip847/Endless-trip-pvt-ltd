import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { track } from "@/lib/analytics";
import { SITE } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noreferrer"
      onClick={() => track("whatsapp_clicked", { source: "float" })}
      className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-teal text-cream shadow-luxe transition hover:bg-teal-soft"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
