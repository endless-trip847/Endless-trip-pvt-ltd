import { createFileRoute, notFound } from "@tanstack/react-router";
import { PolicyArticle } from "@/components/site/PolicyArticle";
import { getPolicy } from "@/data/policies";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  loader: () => {
    const policy = getPolicy("terms");
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) =>
    pageHead({
      title: `${loaderData?.title ?? "Terms of Use"} | Endless Trips`,
      description: loaderData?.description ?? "Terms for using the Endless Trips website.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return <PolicyArticle policy={Route.useLoaderData()} />;
}
