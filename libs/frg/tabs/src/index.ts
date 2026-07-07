import { FrgTabs } from './lib/frg-tabs';
import { FrgTabsContent } from './lib/frg-tabs-content';
import { FrgTabsContentLazy } from './lib/frg-tabs-content-lazy';
import { FrgTabsList } from './lib/frg-tabs-list';
import { FrgTabsPaginatedList } from './lib/frg-tabs-paginated-list';
import { FrgTabsTrigger } from './lib/frg-tabs-trigger';

export * from './lib/frg-tabs';
export * from './lib/frg-tabs-content';
export * from './lib/frg-tabs-content-lazy';
export * from './lib/frg-tabs-list';
export * from './lib/frg-tabs-paginated-list';
export * from './lib/frg-tabs-trigger';

export const FrgTabsImports = [
	FrgTabs,
	FrgTabsList,
	FrgTabsTrigger,
	FrgTabsContent,
	FrgTabsContentLazy,
	FrgTabsPaginatedList,
] as const;
