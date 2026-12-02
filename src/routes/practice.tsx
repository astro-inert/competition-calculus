import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { PracticeView } from '@/components/curriculum-ui';
export const Route = createFileRoute('/practice')({head:()=>pageHead('Practice'),component:PracticeView});
