import { createFileRoute } from "@tanstack/react-router";
import { LearningPage, pageHead } from "@/components/learning-page";
export const Route = createFileRoute("/competitions")({ head: () => pageHead("Competitions"), component: Competitions });
function Competitions() { return <LearningPage title="Competitions" />; }