/**
 * Journal catalogue module.
 *
 * Callers ask for the post list or one slug. Copy, dates, and photographs
 * stay in this module. Journal pages no longer read Supabase.
 */

export type JournalPostRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  hero_image: string;
  author: string;
  published_at: string;
};

const POSTS: JournalPostRecord[] = [
  {
    id: "best-time-to-visit-kashmir",
    slug: "best-time-to-visit-kashmir",
    title: "The Best Time to Visit Kashmir: A Month-by-Month Guide",
    excerpt:
      "From tulip blooms in April to snow-clad pines in December, here is when to plan your Kashmir escape.",
    body: "Kashmir transforms with every season. **Spring (Mar–May)** brings the world-famous Tulip Garden in Srinagar. **Summer (Jun–Aug)** is ideal for Sonmarg, Pahalgam and Gulmarg meadows. **Autumn (Sep–Nov)** dresses Chinar trees in fiery gold. **Winter (Dec–Feb)** turns Gulmarg into India's premier ski destination.",
    hero_image: "/journal/best-time-to-visit-kashmir.jpg",
    author: "Endless Trips",
    published_at: "2026-03-18",
  },
  {
    id: "dubai-on-an-indian-budget",
    slug: "dubai-on-an-indian-budget",
    title: "How to Do Dubai on an Indian Family Budget",
    excerpt:
      "Dubai does not have to be expensive. Here is how Indian families can experience the city for under ₹50,000 per person.",
    body: "Fly midweek from Mumbai or Delhi, stay in Deira, use the Metro, and pre-book Burj Khalifa & Desert Safari combos. Vegetarian Indian food is everywhere — from Bur Dubai to Karama.",
    hero_image: "/journal/dubai-on-an-indian-budget.jpg",
    author: "Endless Trips",
    published_at: "2026-11-14",
  },
  {
    id: "honeymoon-bali-vs-maldives",
    slug: "honeymoon-bali-vs-maldives",
    title: "Honeymoon in Bali vs Maldives — Which One for Indian Couples?",
    excerpt:
      "A candid comparison of cost, vibe, food and visa for two of India's most loved honeymoon destinations.",
    body: "Bali offers culture, beaches, jungle and nightlife at half the cost. Maldives is pure barefoot luxury — overwater villas, snorkeling and silence. Visa-on-arrival for Indians is available for both.",
    hero_image: "/journal/honeymoon-bali-vs-maldives.jpg",
    author: "Endless Trips",
    published_at: "2026-08-21",
  },
  {
    id: "ladakh-road-trip-guide",
    slug: "ladakh-road-trip-guide",
    title: "The Ultimate Leh–Ladakh Road Trip Guide for 2026",
    excerpt:
      "Permits, acclimatisation, fuel stops and the unmissable stretches between Manali and Leh.",
    body: "Begin in Manali, acclimatise at Jispa, cross Baralacha La and Tanglang La. Carry inner-line permits for Pangong, Nubra and Tso Moriri.",
    hero_image: "/journal/ladakh-road-trip-guide.jpg",
    author: "Endless Trips",
    published_at: "2026-06-09",
  },
];

export function listJournalPosts(): JournalPostRecord[] {
  return [...POSTS].sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getJournalPost(slug: string): JournalPostRecord | undefined {
  return POSTS.find((post) => post.slug === slug);
}
