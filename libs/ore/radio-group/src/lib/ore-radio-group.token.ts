import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreRadioGroup } from './ore-radio-group';

const OreRadioGroupToken = new InjectionToken<OreRadioGroup<unknown>>('OreRadioGroupToken');

export function provideOreRadioGroupToken<T>(directive: Type<OreRadioGroup<T>>): ExistingProvider {
	return { provide: OreRadioGroupToken, useExisting: directive };
}

export function injectOreRadioGroup<T = unknown>(): OreRadioGroup<T> {
	return inject(OreRadioGroupToken) as OreRadioGroup<T>;
}
