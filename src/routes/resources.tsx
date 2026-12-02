import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { ResourcesLibraryView } from '@/components/resources-library';

export const Route = createFileRoute('/resources')({
 head: () => pageHead('Resources'),
 component: ResourcesLibraryView,
});
