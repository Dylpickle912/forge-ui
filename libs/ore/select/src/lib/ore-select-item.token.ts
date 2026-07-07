import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';
import type { OreSelectItem } from './ore-select-item';

export const OreSelectItemToken = new InjectionToken<OreSelectItem<unknown>>('OreSelectItemToken');

export function provideOreSelectItem<T>(selectItem: Type<OreSelectItem<T>>): ExistingProvider {
	return { provide: OreSelectItemToken, useExisting: selectItem };
}
