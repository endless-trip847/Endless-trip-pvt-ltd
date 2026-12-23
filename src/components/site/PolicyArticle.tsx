import type { PolicyPage } from "@/data/policies";

export function PolicyArticle({ policy }: { policy: PolicyPage }) {
  return (
    <article className="bg-cream">
      <section className="bg-teal pb-16 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">Studio notes</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 font-display text-5xl font-light tracking-tight text-cream md:text-6xl">
            {policy.title}
          </h1>
          <p className="mt-4 text-sm text-cream/70">Updated {policy.updated}</p>
        </div>
      </section>
      <div className="mx-auto max-w-[900px] space-y-10 px-6 py-16 md:px-10 md:py-20">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-3xl font-light">{section.heading}</h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
