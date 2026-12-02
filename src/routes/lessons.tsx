import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { LessonsView } from '@/components/curriculum-ui';
import { validateModuleSearch } from '@/lib/module-selection';
export const Route = createFileRoute('/lessons')({validateSearch:validateModuleSearch,head:()=>pageHead('Lessons'),component:LessonsView});
