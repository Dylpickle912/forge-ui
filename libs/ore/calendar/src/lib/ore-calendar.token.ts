import {
	type ExistingProvider,
	inject,
	InjectionToken,
	type InputSignal,
	type Signal,
	type Type,
	type WritableSignal,
} from '@angular/core';
import type { OreCalendarCellButton } from './ore-calendar-cell-button';
import type { OreCalendarHeader } from './ore-calendar-header';

export interface OreCalendarBase<T> {
	isSelected: (date: T) => boolean;
	selectDate: (date: T) => void;

	constrainDate: (date: T) => T;
	isDateDisabled: (date: T) => boolean;
	setFocusedDate: (date: T) => void;

	isStartOfRange: (date: T) => boolean;
	isEndOfRange: (date: T) => boolean;
	isBetweenRange: (date: T) => boolean;

	disabled: Signal<boolean>;
	focusedDate: WritableSignal<T>;
	header: Signal<OreCalendarHeader | undefined>;
	days: Signal<T[]>;
	highlightDays: InputSignal<T[]>;

	unregisterCalendarCell(cell: OreCalendarCellButton<T>): void;
	registerCalendarCell(cell: OreCalendarCellButton<T>): void;
}

export const OreCalendarToken = new InjectionToken<OreCalendarBase<unknown>>('OreCalendarToken');

export function provideOreCalendar<T>(instance: Type<OreCalendarBase<T>>): ExistingProvider {
	return { provide: OreCalendarToken, useExisting: instance };
}

/**
 * Inject the calendar component.
 */
export function injectOreCalendar<T>(): OreCalendarBase<T> {
	return inject(OreCalendarToken) as OreCalendarBase<T>;
}
