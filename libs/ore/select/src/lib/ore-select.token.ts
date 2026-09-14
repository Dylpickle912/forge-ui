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
import type { OreSelectItem } from './ore-select-item';
import type { OreSelectSearchTrigger } from './ore-select-search-trigger';
import type { OreSelectTrigger } from './ore-select-trigger';

export interface OreSelectBase<T> {
	disabledState: Signal<boolean>;
	itemToString: InputSignal<SelectItemToString<T> | undefined>;
	keyManager: ActiveDescendantKeyManager<OreSelectItem<T>>;
	value: ModelSignal<T | undefined | null> | ModelSignal<T[] | undefined | null>;
	hasValue: Signal<boolean>;
	isExpanded: Signal<boolean>;
	triggerWidth: Signal<number | null>;
	controlState?: Signal<ControlState | null>;

	/** The current free-text search query. Populated by a search trigger; filtering is the developer's job. */
	search: ModelSignal<string>;

	isSelected: (itemValue: T) => boolean;
	select: (itemValue: T) => void;
	/** Select the active item with Enter key. */
	selectActiveItem: () => void;
	/** Update the search query and open the panel. */
	updateSearch: (value: string) => void;
	open: () => void;
	close: () => void;
	toggle: () => void;
	registerSelectTrigger: (input: OreSelectTrigger) => void;
	registerSearchTrigger: (input: OreSelectSearchTrigger) => void;
	updateTriggerWidth: (width: number | null) => void;
}

export const OreSelectBaseToken = new InjectionToken<OreSelectBase<unknown>>('OreSelectBaseToken');

export function provideOreSelectBase<T>(instance: Type<OreSelectBase<T>>): ExistingProvider {
	return { provide: OreSelectBaseToken, useExisting: instance };
}

/**
 * Inject the select component.
 */
export function injectOreSelectBase<T>(): OreSelectBase<T> {
	return inject(OreSelectBaseToken) as OreSelectBase<T>;
}

export type SelectItemEqualToValue<T> = (itemValue: T, selectedValue: T | undefined | null) => boolean;
export type SelectItemToString<T> = (itemValue: T) => string;

export interface OreSelectConfig<T> {
	isItemEqualToValue: SelectItemEqualToValue<T>;
	itemToString?: SelectItemToString<T>;
}

function getDefaultConfig<T>(): OreSelectConfig<T> {
	return {
		isItemEqualToValue: (itemValue: T, selectedValue: T | undefined | null) => Object.is(itemValue, selectedValue),
		itemToString: undefined,
	};
}

const OreSelectConfigToken = new InjectionToken<OreSelectConfig<unknown>>('OreSelectConfig');

export function provideOreSelectConfig<T>(config: Partial<OreSelectConfig<T>>): ValueProvider {
	return { provide: OreSelectConfigToken, useValue: { ...getDefaultConfig(), ...config } };
}

export function injectOreSelectConfig<T>(): OreSelectConfig<T> {
	const injectedConfig = inject(OreSelectConfigToken, { optional: true });
	return injectedConfig ? (injectedConfig as OreSelectConfig<T>) : getDefaultConfig();
}
