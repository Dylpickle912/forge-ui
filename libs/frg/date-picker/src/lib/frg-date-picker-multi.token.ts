import { inject, InjectionToken, type ValueProvider } from '@angular/core';

export interface FrgDatePickerMultiConfig<T> {
	/**
	 * If true, the date picker will close when the max selection of dates is reached.
	 */
	autoCloseOnMaxSelection: boolean;

	/**
	 * Defines how the date should be displayed in the UI.
	 *
	 * @param dates
	 * @returns formatted date
	 */
	formatDates: (dates: T[]) => string;

	/**
	 * Defines how the date should be transformed before saving to model/form.
	 *
	 * @param dates
	 * @returns transformed date
	 */
	transformDates: (dates: T[]) => T[];
}

function getDefaultConfig<T>(): FrgDatePickerMultiConfig<T> {
	return {
		formatDates: (dates) => dates.map((date) => (date instanceof Date ? date.toDateString() : `${date}`)).join(', '),
		transformDates: (dates) => dates,
		autoCloseOnMaxSelection: false,
	};
}

const FrgDatePickerMultiConfigToken = new InjectionToken<FrgDatePickerMultiConfig<unknown>>('FrgDatePickerMultiConfig');

export function provideFrgDatePickerMultiConfig<T>(config: Partial<FrgDatePickerMultiConfig<T>>): ValueProvider {
	return { provide: FrgDatePickerMultiConfigToken, useValue: { ...getDefaultConfig(), ...config } };
}

export function injectFrgDatePickerMultiConfig<T>(): FrgDatePickerMultiConfig<T> {
	const injectedConfig = inject(FrgDatePickerMultiConfigToken, { optional: true });
	return injectedConfig ? (injectedConfig as FrgDatePickerMultiConfig<T>) : getDefaultConfig();
}
