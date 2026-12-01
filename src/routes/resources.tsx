import { createFileRoute } from "@tanstack/react-router";
import { LearningPage, pageHead } from "@/components/learning-page";
export const Route = createFileRoute("/resources")({ head: () => pageHead("Resources"), component: Resources });
function Resources() { return <LearningPage title="Resources" />; }