import { createFileRoute, notFound } from "@tanstack/react-router";
import { PolicyArticle } from "@/components/site/PolicyArticle";
import { getPolicy } from "@/data/policies";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  loader: () => {
    const policy = getPolicy("privacy");
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) =>
    pageHead({
      title: `${loaderData?.title ?? "Privacy Policy"} | Endless Trips`,
      description: loaderData?.description ?? "How Endless Trips uses enquiry details.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <PolicyArticle policy={Route.useLoaderData()} />;
}
