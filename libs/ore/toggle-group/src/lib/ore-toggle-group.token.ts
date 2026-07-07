import { type ExistingProvider, InjectionToken, type Type, inject } from '@angular/core';
import type { OreToggleGroup } from './ore-toggle-group';

const OreToggleGroupToken = new InjectionToken<OreToggleGroup>('OreToggleGroupToken');

export function injectOreToggleGroup<T>(): OreToggleGroup<T> | null {
	return inject(OreToggleGroupToken, { optional: true }) as OreToggleGroup<T> | null;
}

export function provideOreToggleGroup<T>(value: Type<OreToggleGroup<T>>): ExistingProvider {
	return { provide: OreToggleGroupToken, useExisting: value };
}
