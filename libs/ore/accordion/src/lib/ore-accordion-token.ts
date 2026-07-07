import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreAccordion } from './ore-accordion';
import type { OreAccordionItem } from './ore-accordion-item';

export const OreAccordionToken = new InjectionToken<OreAccordion>('OreAccordionToken');

export function injectOreAccordion() {
	return inject(OreAccordionToken);
}

export function provideOreAccordion(accordion: Type<OreAccordion>): ExistingProvider {
	return { provide: OreAccordionToken, useExisting: accordion };
}

export const OreAccordionItemToken = new InjectionToken<OreAccordionItem>('OreAccordionItemToken');

export function injectOreAccordionItem() {
	return inject(OreAccordionItemToken);
}

export function provideOreAccordionItem(item: Type<OreAccordionItem>): ExistingProvider {
	return { provide: OreAccordionItemToken, useExisting: item };
}
