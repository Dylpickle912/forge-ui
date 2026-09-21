import { InjectionToken } from '@angular/core';

/**
 * A date, as a count of days from the calendar system's own day zero. Negative is before it.
 *
 * Not a `Date`, and not a `{ year, month, day }` record. A number because:
 *
 * - arithmetic is arithmetic — three tendays from now is `day + 30`, and the gap between two
 *   dates is a subtraction;
 * - the day of the week falls out of one modulo, at any week length, with no reference date;
 * - there is no instant involved, so the whole class of "the date moved a day in another
 *   timezone" bugs cannot happen;
 * - it stores as an integer column that indexes and ranges natively.
 *
 * The number is meaningless without knowing whose epoch it counts from, so persist it with the
 * system that produced it — `{ system: 'harptos', day: 544321 }` — never on its own.
 */
export type BrnDayNumber = number;

/**
 * A moment within a day, kept beside the day rather than folded into it.
 *
 * A fractional day number would lose precision and invite rounding, and the length of a day is
 * not universal either: a setting is free to have twenty hours in one.
 */
export interface BrnInstant {
	readonly day: BrnDayNumber;
	/** Seconds since the start of that day. Its length comes from the system. */
	readonly time: number;
}

/**
 * A named stretch of days within a year.
 *
 * Years are described as an ordered list of these rather than as a list of months, because a
 * flat list of months cannot hold a day that belongs to no month — and the Forgotten Realms
 * calendar has five of them. Twelve thirty-day periods plus five one-day festivals describe
 * Harptos exactly; twelve ordinary periods describe the Gregorian year without the concept
 * ever surfacing.
 *
 * A period of length 0 does not occur that year, which is how a leap day that only exists
 * every fourth year is expressed.
 */
export interface BrnYearPeriod {
	readonly name: string;
	readonly length: number;
	/** True for a day outside the ordinary run of months, like a festival. */
	readonly intercalary: boolean;
}

/**
 * One editable piece of a typed date.
 *
 * "month" keeps its name rather than becoming "period", because that is what it is in the
 * calendar almost everyone means. For a system with festival days it addresses the period,
 * whether or not that period is a month.
 */
export type BrnDateSegmentType = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second' | 'dayPeriod';

export type BrnDateGranularity = 'day' | 'minute' | 'second';
export type BrnHourCycle = 12 | 24;

/** A piece of the field: an editable segment, or the text the calendar puts between two. */
export type BrnDateFieldPart =
	| { readonly kind: 'segment'; readonly type: BrnDateSegmentType }
	| { readonly kind: 'literal'; readonly text: string };

/** A day, broken into the parts a person reads and types. */
export interface BrnDateParts {
	readonly year: number;
	/** Index into that year's periods. */
	readonly period: number;
	/** 1-based, within the period. */
	readonly day: number;
}

/**
 * Everything the date elements need to know about a calendar, and the only place any of it is
 * allowed to live.
 *
 * `Intl` belongs to the Gregorian implementation and nowhere else: an `Intl` call outside one
 * of these is a Gregorian fact leaking into code that is supposed to work for any calendar.
 */
export interface BrnCalendarSystem {
	/** Stored alongside a day number so it can be read back. */
	readonly id: string;
	/** Days in a week — seven here, ten for a tenday. */
	readonly weekLength: number;

	readonly hoursInDay: number;
	readonly minutesInHour: number;
	readonly secondsInMinute: number;

	/** The periods of one year, in order. */
	periods(year: number): readonly BrnYearPeriod[];
	daysInYear(year: number): number;

	toParts(day: BrnDayNumber): BrnDateParts;
	fromParts(parts: BrnDateParts): BrnDayNumber;

	/**
	 * Which day of the week a day falls on, 0-based.
	 *
	 * On the interface rather than left to a shared modulo, because where a week starts is a
	 * fact about the calendar: the Gregorian epoch used here is a Thursday, and a calendar
	 * whose days do not cycle at all can answer 0 to everything.
	 */
	dayOfWeek(day: BrnDayNumber): number;
	weekdayName(index: number, format?: 'short' | 'long'): string;

	/** "1492 DR", "2026". */
	formatYear(year: number): string;
	/** One line for a heading: "September 2026", "Hammer 1492 DR". */
	formatPeriod(year: number, period: number): string;
	/** The whole date, for a label or a trigger. */
	formatDate(day: BrnDayNumber): string;

	today(): BrnDayNumber;

	/**
	 * The order of a typed date's segments, and the text between them.
	 *
	 * On the system because the order is a fact about the calendar and the locale that reads
	 * it: Gregorian answers from Intl, and a calendar Intl has never heard of answers for
	 * itself.
	 */
	fieldParts(granularity: BrnDateGranularity, hourCycle: BrnHourCycle): readonly BrnDateFieldPart[];
}

/**
 * The system every date element uses unless it is given another one.
 *
 * Provided at the root as Gregorian, so nothing has to be configured for the calendar almost
 * everyone means.
 */
export const BRN_CALENDAR_SYSTEM = new InjectionToken<BrnCalendarSystem>('BrnCalendarSystem');

// ---------------------------------------------------------------- shared maths

/** Positive modulo, since `%` keeps the sign of the left operand and day numbers go negative. */
export function mod(value: number, by: number): number {
	return ((value % by) + by) % by;
}

/**
 * The day a year starts on, found by walking from the epoch.
 *
 * Deliberately a loop rather than a formula: a formula has to know the leap rule, and the
 * point of this file is not knowing any. Systems with an expensive year length can override
 * `fromParts` with something closed-form.
 */
export function startOfYear(system: BrnCalendarSystem, year: number, epochYear: number): BrnDayNumber {
	let day = 0;

	if (year >= epochYear) {
		for (let y = epochYear; y < year; y++) day += system.daysInYear(y);
	} else {
		for (let y = year; y < epochYear; y++) day -= system.daysInYear(y);
	}

	return day;
}

/** Walk a year's periods to find which one a day falls in. */
export function partsFromDayOfYear(
	system: BrnCalendarSystem,
	year: number,
	dayOfYear: number,
): BrnDateParts {
	let remaining = dayOfYear;

	const periods = system.periods(year);
	for (let index = 0; index < periods.length; index++) {
		const length = periods[index].length;
		if (remaining < length) return { year, period: index, day: remaining + 1 };
		remaining -= length;
	}

	// Past the end of the year: hand back the last day rather than something impossible.
	const last = periods.length - 1;
	return { year, period: last, day: periods[last].length };
}

/** How far into its year a set of parts sits. */
export function dayOfYearFromParts(system: BrnCalendarSystem, parts: BrnDateParts): number {
	const periods = system.periods(parts.year);
	let offset = 0;

	for (let index = 0; index < parts.period && index < periods.length; index++) {
		offset += periods[index].length;
	}

	return offset + (parts.day - 1);
}
