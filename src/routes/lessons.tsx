import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { LessonsView } from '@/components/curriculum-ui';
export const Route = createFileRoute('/lessons')({head:()=>pageHead('Lessons'),component:LessonsView});
