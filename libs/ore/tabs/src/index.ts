import { OreTabs } from './lib/ore-tabs';
import { OreTabsContent } from './lib/ore-tabs-content';
import { OreTabsContentLazy } from './lib/ore-tabs-content-lazy';
import { OreTabsList } from './lib/ore-tabs-list';
import { OreTabsTrigger } from './lib/ore-tabs-trigger';

export * from './lib/ore-tabs';
export * from './lib/ore-tabs-content';
export * from './lib/ore-tabs-content-lazy';
export * from './lib/ore-tabs-list';
export * from './lib/ore-tabs-paginated-list';
export * from './lib/ore-tabs-trigger';

export const OreTabsImports = [OreTabs, OreTabsList, OreTabsTrigger, OreTabsContent, OreTabsContentLazy] as const;
