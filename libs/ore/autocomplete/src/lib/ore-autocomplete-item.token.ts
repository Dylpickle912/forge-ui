import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';
import type { OreAutocompleteItem } from './ore-autocomplete-item';

export const OreAutocompleteItemToken = new InjectionToken<OreAutocompleteItem<unknown>>('OreAutocompleteItemToken');

export function provideOreAutocompleteItem<T>(autocomplete: Type<OreAutocompleteItem<T>>): ExistingProvider {
	return { provide: OreAutocompleteItemToken, useExisting: autocomplete };
}
