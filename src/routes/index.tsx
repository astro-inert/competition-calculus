import { createFileRoute } from "@tanstack/react-router";
import { OverviewPage, pageHead } from "@/components/learning-page";
export const Route = createFileRoute("/")({
  head: () => pageHead("Overview"),
  component: OverviewPage,
});
