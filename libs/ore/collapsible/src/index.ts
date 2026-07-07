import { OreCollapsible } from './lib/ore-collapsible';
import { OreCollapsibleContent } from './lib/ore-collapsible-content';
import { OreCollapsibleTrigger } from './lib/ore-collapsible-trigger';

export * from './lib/ore-collapsible';
export * from './lib/ore-collapsible-content';
export * from './lib/ore-collapsible-token';
export * from './lib/ore-collapsible-trigger';

export const OreCollapsibleImports = [OreCollapsible, OreCollapsibleTrigger, OreCollapsibleContent] as const;
