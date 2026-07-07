import { OreAccordion } from './lib/ore-accordion';
import { OreAccordionContent } from './lib/ore-accordion-content';
import { OreAccordionHeader } from './lib/ore-accordion-header';
import { OreAccordionItem } from './lib/ore-accordion-item';
import { OreAccordionTrigger } from './lib/ore-accordion-trigger';

export * from './lib/ore-accordion';
export * from './lib/ore-accordion-content';
export * from './lib/ore-accordion-header';
export * from './lib/ore-accordion-item';
export * from './lib/ore-accordion-token';
export * from './lib/ore-accordion-trigger';

export const OreAccordionImports = [
	OreAccordion,
	OreAccordionContent,
	OreAccordionHeader,
	OreAccordionItem,
	OreAccordionTrigger,
] as const;
