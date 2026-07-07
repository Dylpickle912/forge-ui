import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';
import type { OreComboboxItem } from './ore-combobox-item';

export const OreComboboxItemToken = new InjectionToken<OreComboboxItem<unknown>>('OreComboboxItemToken');

export function provideOreComboboxItem<T>(comboboxItem: Type<OreComboboxItem<T>>): ExistingProvider {
	return { provide: OreComboboxItemToken, useExisting: comboboxItem };
}
