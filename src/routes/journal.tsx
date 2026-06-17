import { createFileRoute, Link } from "@tanstack/react-router";
import { listPosts } from "@/lib/site.functions";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "The Journal - Travel Stories and Guides" },
      { name: "description", content: "Long-form travel writing, destination guides and tips from the Endless Trips atelier - written for Indian travellers." },
      { property: "og:title", content: "The Journal - Travel Stories and Guides" },
      { property: "og:description", content: "Long-form travel writing, destination guides and tips from the Endless Trips atelier - written for Indian travellers." },
      { property: "og:url", content: `${SITE}/journal` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/journal` }],
  }),
  loader: async () => ({ posts: await listPosts() }),
  component: JournalPage,
});

function JournalPage() {
  const { posts } = Route.useLoaderData();
  const [first, ...rest] = posts;
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
      <p className="eyebrow">The Journal</p>
      <h1 className="mt-3 font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">The Journal - Travel Stories and Guides</h1>

      {first && (
        <Link to="/journal/$slug" params={{ slug: first.slug }} className="mt-16 grid gap-10 border-t border-border pt-10 md:grid-cols-12">
          <div className="md:col-span-7 aspect-[16/10] overflow-hidden bg-muted">
            <img src={first.hero_image ?? ""} alt={first.title} className="h-full w-full object-cover" />
          </div>
          <div className="md:col-span-5 md:pt-6">
            <p className="eyebrow">Featured · {new Date(first.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-6xl text-balance">{first.title}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{first.excerpt}</p>
            <p className="mt-6 underline-offset-4 hover:underline">Read essay →</p>
          </div>
        </Link>
      )}

      <div className="mt-24 grid gap-12 border-t border-border pt-12 md:grid-cols-3">
        {rest.map((p: any) => (
          <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="group">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img src={p.hero_image ?? ""} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="eyebrow mt-4">{new Date(p.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
            <h3 className="mt-2 font-display text-2xl leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
