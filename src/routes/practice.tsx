import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/components/learning-page';
import { PracticeView } from '@/components/curriculum-ui';
import { validateModuleSearch } from '@/lib/module-selection';
export const Route = createFileRoute('/practice')({validateSearch:validateModuleSearch,head:()=>pageHead('Practice'),component:PracticeView});
