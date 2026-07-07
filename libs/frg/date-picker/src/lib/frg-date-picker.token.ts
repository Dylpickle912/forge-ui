import {
	type ExistingProvider,
	inject,
	InjectionToken,
	type Signal,
	type Type,
	type ValueProvider,
} from '@angular/core';
import type { OrePopover } from '@forge-ui/ore/popover';

export interface FrgDatePickerBase<T> {
	popover: Signal<OrePopover>;
	disabledState: Signal<boolean>;
	formattedDate: Signal<string | undefined>;
	hasDate: Signal<boolean>;
	/** Commit a date to the picker (e.g. from a parsed input). Pass `undefined` to clear. Optional. */
	updateDate?(value: T | undefined): void;
	// used for ControlValueAccessor
	touched?(): void;
}

export const FrgDatePickerToken = new InjectionToken<FrgDatePickerBase<unknown>>('FrgDatePickerToken');

export function provideFrgDatePicker(instance: Type<FrgDatePickerBase<unknown>>): ExistingProvider {
	return { provide: FrgDatePickerToken, useExisting: instance };
}

/**
 * Inject the date picker component.
 */
export function injectFrgDatePicker<T>(): FrgDatePickerBase<T> {
	return inject(FrgDatePickerToken) as FrgDatePickerBase<T>;
}

export interface FrgDatePickerConfig<T> {
	/**
	 * If true, the date picker will close when a date is selected.
	 */
	autoCloseOnSelect: boolean;

	/**
	 * Defines how the date should be displayed in the UI.
	 *
	 * @param date
	 * @returns formatted date
	 */
	formatDate: (date: T) => string;

	/**
	 * Defines how the date should be transformed before saving to model/form.
	 *
	 * @param date
	 * @returns transformed date
	 */
	transformDate: (date: T) => T;

	/**
	 * Parse a user-entered string into a date.
	 *
	 * @param value the raw string from the input
	 * @returns the parsed date, or `undefined` when the value can't be parsed
	 */
	parseDate: (value: string) => T | undefined;
}

function getDefaultConfig<T>(): FrgDatePickerConfig<T> {
	return {
		formatDate: (date) => (date instanceof Date ? date.toDateString() : `${date}`),
		transformDate: (date) => date,
		parseDate: (value) => {
			const date = new Date(value);
			return isNaN(date.getTime()) ? undefined : (date as T);
		},
		autoCloseOnSelect: false,
	};
}

const FrgDatePickerConfigToken = new InjectionToken<FrgDatePickerConfig<unknown>>('FrgDatePickerConfig');

export function provideFrgDatePickerConfig<T>(config: Partial<FrgDatePickerConfig<T>>): ValueProvider {
	return { provide: FrgDatePickerConfigToken, useValue: { ...getDefaultConfig(), ...config } };
}

export function injectFrgDatePickerConfig<T>(): FrgDatePickerConfig<T> {
	const injectedConfig = inject(FrgDatePickerConfigToken, { optional: true });
	return injectedConfig ? (injectedConfig as FrgDatePickerConfig<T>) : getDefaultConfig();
}
