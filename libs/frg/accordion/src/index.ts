import { FrgAccordion } from './lib/frg-accordion';
import { FrgAccordionContent } from './lib/frg-accordion-content';
import { FrgAccordionItem } from './lib/frg-accordion-item';
import { FrgAccordionTrigger } from './lib/frg-accordion-trigger';

export * from './lib/frg-accordion';
export * from './lib/frg-accordion-content';
export * from './lib/frg-accordion-item';
export * from './lib/frg-accordion-trigger';

export const FrgAccordionImports = [FrgAccordion, FrgAccordionItem, FrgAccordionContent, FrgAccordionTrigger] as const;
