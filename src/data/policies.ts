/**
 * Policy catalogue module.
 *
 * Callers ask for a policy page. Titles, paths, and section copy stay here.
 */

export type PolicySection = {
  heading: string;
  body: string[];
};

export type PolicyPage = {
  slug: "privacy" | "terms" | "cancellation";
  path: string;
  title: string;
  description: string;
  updated: string;
  sections: PolicySection[];
};

const POLICIES: PolicyPage[] = [
  {
    slug: "privacy",
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How Endless Trips Pvt. Ltd. uses names, phone numbers, emails, and trip details shared through this website.",
    updated: "23 December 2026",
    sections: [
      {
        heading: "Who we are",
        body: [
          "Endless Trips Pvt. Ltd. is a travel studio at 227, Olive Greens, Gota, SG Highway, Ahmedabad, Gujarat, India. You can write to sales@endlesstrips.in or call +91 72850 64444.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "When you send an enquiry we collect the name, email, WhatsApp number, destination, dates, party size, and notes you choose to share.",
          "If you search for a country or trip type on this site, we record the search words, the page, and how many guides matched. We do not need your name for that.",
          "If analytics is enabled, we record page views and events such as a search or an enquiry so we can see which pages help people plan.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use enquiry details to reply with recommendations, prepare an itinerary, and arrange travel you ask us to book.",
          "We use search and conversion events to decide which country guides and journeys to improve. We do not sell personal details.",
        ],
      },
      {
        heading: "WhatsApp, email, and suppliers",
        body: [
          "Enquiries may reach us by email and by WhatsApp. WhatsApp is operated by Meta; their terms apply to that chat.",
          "If you ask us to book, we share only the details a hotel, airline, visa desk, or ground partner needs to fulfil that booking.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep enquiry records for as long as needed to plan or service a trip, and to meet tax or legal duties. You may ask us to correct or delete your details by writing to sales@endlesstrips.in.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    path: "/terms",
    title: "Terms of Use",
    description:
      "Terms for using the Endless Trips website, country guides, and recommendation enquiries.",
    updated: "23 December 2026",
    sections: [
      {
        heading: "The website",
        body: [
          "Country guides, budgets, flight ranges, and day counts on this site are planning notes for Indian travellers. They are not a confirmed quote.",
          "A journey is confirmed only after we share a written itinerary and you accept the price and supplier terms for that trip.",
        ],
      },
      {
        heading: "Enquiries",
        body: [
          "Sending the form or a WhatsApp message asks us to recommend. It does not reserve a hotel, flight, or visa slot.",
          "Please share accurate contact details so we can reply. We may refuse a request that looks automated or abusive.",
        ],
      },
      {
        heading: "Prices and availability",
        body: [
          "Starting budgets can change with season, stay, flights, and exchange rates. The figure that matters is the one on your confirmed itinerary.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "We plan with care. Airlines, hotels, weather, visas, and local authorities remain outside our control. Travel insurance is strongly advised.",
        ],
      },
    ],
  },
  {
    slug: "cancellation",
    path: "/cancellation",
    title: "Cancellation Policy",
    description:
      "How cancellations and changes work for Endless Trips journeys once hotels, flights, or other suppliers are confirmed.",
    updated: "23 December 2026",
    sections: [
      {
        heading: "Before you pay",
        body: [
          "An enquiry or recommendation can be withdrawn at any time. There is no cancellation fee until you accept a written itinerary and pay a deposit or full amount.",
        ],
      },
      {
        heading: "After a booking is confirmed",
        body: [
          "Each hotel, airline, cruise, permit, and activity has its own cancellation rule. We share those rules with you before you pay.",
          "Our service fee, if any, is stated on the itinerary. Supplier charges are passed on as they apply to your dates.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "Date or name changes depend on the supplier. Tell us as early as you can. We will say what is possible and what it costs before we request the change.",
        ],
      },
      {
        heading: "How to cancel",
        body: [
          "Write to sales@endlesstrips.in or WhatsApp +91 72850 64444 with the traveller names and travel dates. We confirm the cancellation in writing, including any refund timeline.",
        ],
      },
    ],
  },
];

const POLICY_BY_SLUG = new Map(POLICIES.map((policy) => [policy.slug, policy]));

export function listPolicies(): PolicyPage[] {
  return POLICIES;
}

export function getPolicy(slug: string): PolicyPage | undefined {
  return POLICY_BY_SLUG.get(slug as PolicyPage["slug"]);
}
