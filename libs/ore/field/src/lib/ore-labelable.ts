import { type ExistingProvider, inject, InjectionToken, type Signal, type Type } from '@angular/core';

export interface OreLabelable {
	labelableId: Signal<string | null | undefined>;
}

export const OreLabelable = new InjectionToken<OreLabelable>('OreLabelable');

export function provideOreLabelable(labelable: Type<OreLabelable>): ExistingProvider {
	return { provide: OreLabelable, useExisting: labelable };
}

export function injectOreLabelable(): OreLabelable | null {
	return inject(OreLabelable, { optional: true });
}
