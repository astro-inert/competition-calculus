import { createFileRoute } from "@tanstack/react-router";
import { LearningPage, pageHead } from "@/components/learning-page";
export const Route = createFileRoute("/lessons")({ head: () => pageHead("Lessons"), component: Lessons });
function Lessons() { return <LearningPage title="Lessons" />; }