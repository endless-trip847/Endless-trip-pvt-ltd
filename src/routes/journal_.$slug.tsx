import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost } from "@/lib/site.functions";
import { formatJournalDate, journalArticleHead, renderJournalBody } from "@/lib/journal";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/journal_/$slug")({
  loader: async ({ params }) => {
    const post = await getPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Journal" }] };
    const article = journalArticleHead(loaderData.post, params.slug);
    const head = pageHead({
      title: article.title,
      description: article.description,
      path: article.path,
      image: article.image,
      type: "article",
    });
    return {
      meta: [
        ...head.meta,
        { property: "article:published_time", content: article.publishedAt },
        { property: "article:author", content: article.author },
      ],
      links: head.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(article.jsonLd),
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
      <p className="mt-3 text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <article>
      <header className="mx-auto max-w-3xl px-6 pt-20 text-center md:pt-28">
        <p className="eyebrow">{formatJournalDate(post.published_at)} · by {post.author}</p>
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
          {renderJournalBody(post.body).map((html, index) => (
            <p
              key={index}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ))}
        </div>
        <div className="mt-16 border-t border-border pt-8 text-center">
          <Link to="/journal" className="eyebrow underline-offset-4 hover:underline">← Back to all entries</Link>
        </div>
      </div>
    </article>
  );
}
