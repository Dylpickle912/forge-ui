import type { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import {
	type ExistingProvider,
	inject,
	InjectionToken,
	type InputSignal,
	type ModelSignal,
	type Signal,
	type Type,
	type ValueProvider,
} from '@angular/core';
import type { ControlState } from '@forge-ui/ore/forms';
import type { OreAutocompleteInput } from './ore-autocomplete-input';
import type { OreAutocompleteItem } from './ore-autocomplete-item';

export interface OreAutocompleteBase<T> {
	itemToString: InputSignal<AutocompleteItemToString<T> | undefined>;
	search: ModelSignal<string>;
	disabled: Signal<boolean>;
	disabledState: Signal<boolean>;
	keyManager: ActiveDescendantKeyManager<OreAutocompleteItem<T>>;
	value: ModelSignal<T | undefined | null> | ModelSignal<string | undefined | null>;
	visibleItems: Signal<boolean>;
	isExpanded: Signal<boolean>;
	searchInputWrapperWidth: Signal<number | null>;
	controlState: Signal<ControlState | null> | undefined;

	updateSearch: (value: string) => void;
	isSelected: (itemValue: T) => boolean;
	select: (itemValue: T) => void;
	open: () => void;
	resetValue: () => void;
	/** Select the active item with Enter key. */
	selectActiveItem: () => void;
	registerAutocompleteInput: (input: OreAutocompleteInput<T>) => void;
	updateInputWidth: (width: number | null) => void;
}

export const OreAutocompleteBaseToken = new InjectionToken<OreAutocompleteBase<unknown>>('OreAutocompleteBaseToken');

export function provideOreAutocompleteBase<T>(autocomplete: Type<OreAutocompleteBase<T>>): ExistingProvider {
	return { provide: OreAutocompleteBaseToken, useExisting: autocomplete };
}

export function injectOreAutocompleteBase<T>(): OreAutocompleteBase<T> {
	return inject(OreAutocompleteBaseToken) as OreAutocompleteBase<T>;
}

// config
export type AutocompleteItemEqualToValue<T> = (itemValue: T, selectedValue: T | undefined | null) => boolean;
export type AutocompleteItemToString<T> = (itemValue: T) => string;

export interface OreAutocompleteConfig<T> {
	isItemEqualToValue: AutocompleteItemEqualToValue<T>;
	itemToString?: AutocompleteItemToString<T>;
	autoHighlight: boolean;
}

function getDefaultConfig<T>(): OreAutocompleteConfig<T> {
	return {
		isItemEqualToValue: (itemValue: T, selectedValue: T | undefined | null) => Object.is(itemValue, selectedValue),
		itemToString: undefined,
		autoHighlight: false,
	};
}

const OreAutocompleteConfigToken = new InjectionToken<OreAutocompleteConfig<unknown>>('OreAutocompleteConfig');

export function provideOreAutocompleteConfig<T>(config: Partial<OreAutocompleteConfig<T>>): ValueProvider {
	return { provide: OreAutocompleteConfigToken, useValue: { ...getDefaultConfig(), ...config } };
}

export function injectOreAutocompleteConfig<T>(): OreAutocompleteConfig<T> {
	const injectedConfig = inject(OreAutocompleteConfigToken, { optional: true });
	return injectedConfig ? (injectedConfig as OreAutocompleteConfig<T>) : getDefaultConfig();
}
