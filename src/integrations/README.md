# Integrations

The live site no longer reads or writes Supabase. Journal posts live in `src/data/journal-posts.ts`. Inquiries go through `submitInquiry` and still open WhatsApp through `inquiryWhatsAppHref` in `src/lib/inquiry.ts`.

## Leftover Supabase files

`src/integrations/supabase/` is unused template code from the earlier Lovable setup. Do not call it from routes or components.

## Inquiry delivery

The live form calls `submitInquiry`, then opens WhatsApp. Mail, Turnstile, and PostHog keys are documented in [docs/environment.md](../../docs/environment.md).
