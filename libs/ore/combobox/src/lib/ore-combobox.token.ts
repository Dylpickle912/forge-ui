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
import type { OreComboboxChipInput } from './ore-combobox-chip-input';
import { comboboxContainsFilter } from './ore-combobox-filter';
import type { OreComboboxInput } from './ore-combobox-input';
import type { OreComboboxItem } from './ore-combobox-item';

export type ComboboxInputMode = 'combobox' | 'popup';

export interface OreComboboxBase<T> {
	filter: InputSignal<ComboboxFilter<T>>;
	itemToString: InputSignal<ComboboxItemToString<T> | undefined>;
	collator: Signal<Intl.Collator>;
	search: ModelSignal<string>;
	disabled: Signal<boolean>;
	disabledState: Signal<boolean>;
	keyManager: ActiveDescendantKeyManager<OreComboboxItem<T>>;
	value: ModelSignal<T | undefined | null> | ModelSignal<T[] | undefined | null>;
	visibleItems: Signal<boolean>;
	isExpanded: Signal<boolean>;
	searchInputWrapperWidth: Signal<number | null>;
	mode: Signal<ComboboxInputMode>;
	controlState?: Signal<ControlState | null>;
	hasValue: Signal<boolean>;

	isSelected: (itemValue: T) => boolean;
	select: (itemValue: T) => void;
	open: () => void;
	resetValue: () => void;
	resetSearch: () => void;
	/** Select the active item with Enter key. */
	selectActiveItem: () => void;
	/** Remove last selected item with Backspace key. Only works with multiple selection comboboxes. */
	removeLastSelectedItem: () => void;
	removeValue: (value: T) => void;
	/** Register the combobox input component for single selection mode */
	registerComboboxInput?: (input: OreComboboxInput<T>) => void;
	/** Register the combobox chip input component for multi selection mode */
	registerComboboxChipInput?: (input: OreComboboxChipInput<T>) => void;
	updateInputWidth: (width: number | null) => void;
}

export const OreComboboxBaseToken = new InjectionToken<OreComboboxBase<unknown>>('OreComboboxBaseToken');

export function provideOreComboboxBase<T>(instance: Type<OreComboboxBase<T>>): ExistingProvider {
	return { provide: OreComboboxBaseToken, useExisting: instance };
}

/**
 * Inject the combobox component.
 */
export function injectOreComboboxBase<T>(): OreComboboxBase<T> {
	return inject(OreComboboxBaseToken) as OreComboboxBase<T>;
}

// config
export interface ComboboxFilterOptions extends Intl.CollatorOptions {
	/**
	 * The locale to use for string comparison.
	 * Defaults to the user's runtime locale.
	 */
	locale?: Intl.LocalesArgument;
}

export type ComboboxFilter<T> = (
	itemValue: T,
	search: string,
	collator: Intl.Collator,
	itemToString?: ComboboxItemToString<T>,
) => boolean;

export type ComboboxItemEqualToValue<T> = (itemValue: T, selectedValue: T | undefined | null) => boolean;

export type ComboboxItemToString<T> = (itemValue: T) => string;

export interface OreComboboxConfig<T> {
	filterOptions: ComboboxFilterOptions;
	filter: ComboboxFilter<T>;
	isItemEqualToValue: ComboboxItemEqualToValue<T>;
	itemToString?: ComboboxItemToString<T>;
	autoHighlight: boolean;
	/** Whether to reset the search and close the popover after selecting an item when the search is active. */
	closeOnSelect: boolean;
}

function getDefaultConfig<T>(): OreComboboxConfig<T> {
	return {
		filterOptions: {
			usage: 'search',
			sensitivity: 'base',
			ignorePunctuation: true,
		},
		filter: (itemValue: T, search: string, collator: Intl.Collator, itemToString?: ComboboxItemToString<T>) =>
			comboboxContainsFilter(itemValue, search, collator, itemToString),
		isItemEqualToValue: (itemValue: T, selectedValue: T | undefined | null) => Object.is(itemValue, selectedValue),
		itemToString: undefined,
		autoHighlight: false,
		closeOnSelect: true,
	};
}

const OreComboboxConfigToken = new InjectionToken<OreComboboxConfig<unknown>>('OreComboboxConfig');

export function provideOreComboboxConfig<T>(config: Partial<OreComboboxConfig<T>>): ValueProvider {
	return { provide: OreComboboxConfigToken, useValue: { ...getDefaultConfig(), ...config } };
}

export function injectOreComboboxConfig<T>(): OreComboboxConfig<T> {
	const injectedConfig = inject(OreComboboxConfigToken, { optional: true });
	return injectedConfig ? (injectedConfig as OreComboboxConfig<T>) : getDefaultConfig();
}
