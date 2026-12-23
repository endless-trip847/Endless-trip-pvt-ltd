import { createFileRoute, Link } from "@tanstack/react-router";
import { listPosts } from "@/lib/site.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/journal")({
  head: () =>
    pageHead({
      title: "The Journal — Travel Stories and Guides | Endless Trips",
      description:
        "Long-form travel writing, destination guides and tips from the Endless Trips atelier — written for Indian travellers.",
      path: "/journal",
    }),
  loader: async () => ({ posts: await listPosts() }),
  component: JournalPage,
});

function JournalPage() {
  const { posts } = Route.useLoaderData();
  const [first, ...rest] = posts;
  return (
    <div className="bg-cream">
      <section className="bg-teal pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">The Journal</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl text-balance">
            Stories, guides and{" "}
            <em className="font-serif italic font-light">inspiration</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/70">
            Long-form travel writing from the Endless Trips atelier — destination deep-dives,
            seasonal guides, and essays for the curious traveller.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10">
        {first && (
          <Link
            to="/journal/$slug"
            params={{ slug: first.slug }}
            className="-mt-10 grid gap-10 overflow-hidden rounded-2xl bg-ivory shadow-soft md:-mt-14 md:grid-cols-12"
          >
            <div className="md:col-span-7 aspect-[16/10] overflow-hidden bg-sand">
              <img src={first.hero_image ?? ""} alt={first.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center px-6 pb-8 md:col-span-5 md:px-0 md:pr-10 md:py-10">
              <p className="eyebrow">
                Featured &middot; {new Date(first.published_at ?? "").toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}
              </p>
              <h2 className="mt-3 font-display text-3xl font-light leading-tight md:text-5xl text-balance">{first.title}</h2>
              <p className="mt-5 font-serif text-lg leading-relaxed text-muted-foreground">{first.excerpt}</p>
              <p className="mt-6 text-sm font-semibold text-teal underline-offset-4 hover:underline">Read essay</p>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="mt-20 grid gap-12 border-t border-border pt-12 md:mt-24 md:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                  <img
                    src={p.hero_image ?? ""}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5">
                  {new Date(p.published_at ?? "").toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}
                </p>
                <h3 className="mt-2 font-display text-2xl font-light leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
