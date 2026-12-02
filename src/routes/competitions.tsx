import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { CompetitionsView } from '@/components/curriculum-ui';
export const Route = createFileRoute('/competitions')({head:()=>pageHead('Competitions'),component:CompetitionsView});
