import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { ResourcesView } from '@/components/curriculum-ui';
export const Route = createFileRoute('/resources')({head:()=>pageHead('Resources'),component:ResourcesView});
