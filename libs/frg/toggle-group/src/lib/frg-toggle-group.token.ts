import { type ExistingProvider, InjectionToken, type Type, inject } from '@angular/core';
import type { FrgToggleGroup } from './frg-toggle-group';

export const FrgToggleGroupToken = new InjectionToken<FrgToggleGroup>('FrgToggleGroupToken');

export function injectFrgToggleGroup(): FrgToggleGroup {
	return inject(FrgToggleGroupToken);
}

export function provideFrgToggleGroup(toggleGroup: Type<FrgToggleGroup>): ExistingProvider {
	return { provide: FrgToggleGroupToken, useExisting: toggleGroup };
}
