import { createFileRoute } from "@tanstack/react-router";
import { LearningPage, pageHead } from "@/components/learning-page";
export const Route = createFileRoute("/practice")({ head: () => pageHead("Practice"), component: Practice });
function Practice() { return <LearningPage title="Practice" />; }