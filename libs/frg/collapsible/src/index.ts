import { FrgCollapsible } from './lib/frg-collapsible';
import { FrgCollapsibleContent } from './lib/frg-collapsible-content';
import { FrgCollapsibleTrigger } from './lib/frg-collapsible-trigger';

export * from './lib/frg-collapsible';
export * from './lib/frg-collapsible-content';
export * from './lib/frg-collapsible-trigger';

export const FrgCollapsibleImports = [FrgCollapsible, FrgCollapsibleContent, FrgCollapsibleTrigger] as const;
