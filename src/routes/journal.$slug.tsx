import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost } from "@/lib/site.functions";

const SITE = "https://endless-holidays.lovable.app";

export const Route = createFileRoute("/journal/$slug")({
  loader: async ({ params }) => {
    const post = await getPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Journal" }] };
    const post = loaderData.post;
    const url = `${SITE}/journal/${params.slug}`;
    const title = post.title.length <= 60 ? post.title : post.title.slice(0, 57) + "…";
    const desc = (post.excerpt ?? post.title).slice(0, 160);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: String(post.hero_image ?? "") },
        { property: "article:published_time", content: String(post.published_at ?? "") },
        { property: "article:author", content: String(post.author ?? "") },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: desc,
            image: post.hero_image ? [post.hero_image] : [],
            datePublished: post.published_at,
            author: { "@type": "Person", name: post.author },
            publisher: {
              "@type": "Organization",
              name: "Endless Trips",
              logo: { "@type": "ImageObject", url: `${SITE}/favicon.ico` },
            },
            mainEntityOfPage: url,
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-5xl">Story not found</h1>
      <Link to="/journal" className="mt-6 inline-block underline">Back to Journal</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Couldn't load this story</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <article>
      <header className="mx-auto max-w-3xl px-6 pt-20 text-center md:pt-28">
        <p className="eyebrow">{new Date(post.published_at).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })} · by {post.author}</p>
        <h1 className="mt-4 font-display text-5xl leading-[1] tracking-tight md:text-7xl text-balance">{post.title}</h1>
        <p className="mt-6 text-lg text-muted-foreground text-pretty">{post.excerpt}</p>
      </header>
      {post.hero_image && (
        <div className="mx-auto mt-16 max-w-[1400px] px-6 md:px-10">
          <img src={post.hero_image} alt={post.title} className="aspect-[16/9] w-full object-cover" />
        </div>
      )}
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="space-y-6 font-display text-xl leading-relaxed text-foreground/85">
          {(post.body ?? "").split(/\n+/).map((para: string, i: number) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
          ))}
        </div>
        <div className="mt-16 border-t border-border pt-8 text-center">
          <Link to="/journal" className="eyebrow underline-offset-4 hover:underline">← Back to all entries</Link>
        </div>
      </div>
    </article>
  );
}
