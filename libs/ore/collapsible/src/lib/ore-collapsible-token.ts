import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreCollapsible } from './ore-collapsible';

export const OreCollapsibleToken = new InjectionToken<OreCollapsible>('OreCollapsibleToken');

export function injectOreCollapsible() {
	return inject(OreCollapsibleToken, { optional: true });
}

export function provideOreCollapsible(collapsible: Type<OreCollapsible>): ExistingProvider {
	return { provide: OreCollapsibleToken, useExisting: collapsible };
}
