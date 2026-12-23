import { createFileRoute, notFound } from "@tanstack/react-router";
import { PolicyArticle } from "@/components/site/PolicyArticle";
import { getPolicy } from "@/data/policies";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/cancellation")({
  loader: () => {
    const policy = getPolicy("cancellation");
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) =>
    pageHead({
      title: `${loaderData?.title ?? "Cancellation Policy"} | Endless Trips`,
      description:
        loaderData?.description ?? "How cancellations work for Endless Trips journeys.",
      path: "/cancellation",
    }),
  component: CancellationPage,
});

function CancellationPage() {
  return <PolicyArticle policy={Route.useLoaderData()} />;
}
