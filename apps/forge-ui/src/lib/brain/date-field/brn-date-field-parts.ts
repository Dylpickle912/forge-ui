/**
 * Segment maths for the date field, kept free of Angular so it can be reasoned about — and
 * checked — on its own. Everything here is a pure function over plain values.
 */

export type BrnDateSegmentType = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second' | 'dayPeriod';
export type BrnDateGranularity = 'day' | 'minute' | 'second';
export type BrnHourCycle = 12 | 24;

/** One piece of the field: an editable segment, or the text the locale puts between two. */
export type BrnDateFieldPart =
	| { readonly kind: 'segment'; readonly type: BrnDateSegmentType }
	| { readonly kind: 'literal'; readonly text: string };

export interface BrnDateSegmentValues {
	year: number | null;
	month: number | null;
	day: number | null;
	hour: number | null;
	minute: number | null;
	second: number | null;
	dayPeriod: 'AM' | 'PM' | null;
}

export const EMPTY_SEGMENTS: BrnDateSegmentValues = {
	year: null,
	month: null,
	day: null,
	hour: null,
	minute: null,
	second: null,
	dayPeriod: null,
};

const PLACEHOLDERS: Record<BrnDateSegmentType, string> = {
	year: 'yyyy',
	month: 'mm',
	day: 'dd',
	hour: 'hh',
	minute: 'mm',
	second: 'ss',
	dayPeriod: '--',
};

const LABELS: Record<BrnDateSegmentType, string> = {
	year: 'Year',
	month: 'Month',
	day: 'Day',
	hour: 'Hour',
	minute: 'Minute',
	second: 'Second',
	dayPeriod: 'AM or PM',
};

export function segmentPlaceholder(type: BrnDateSegmentType): string {
	return PLACEHOLDERS[type];
}

export function segmentLabel(type: BrnDateSegmentType): string {
	return LABELS[type];
}

/** How many digits can be typed into a segment before it must be full. */
export function segmentDigits(type: BrnDateSegmentType): number {
	return type === 'year' ? 4 : 2;
}

export function daysInMonth(year: number | null, month: number | null): number {
	if (month === null) return 31;
	// Day 0 of the next month is the last day of this one, so February works out by itself,
	// leap year included. An unknown year is treated as a leap year so 29 stays typeable.
	return new Date(year ?? 2024, month, 0).getDate();
}

export function dateFormatOptions(
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): Intl.DateTimeFormatOptions {
	const options: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	};

	if (granularity !== 'day') {
		options.hour = '2-digit';
		options.minute = '2-digit';
		options.hour12 = hourCycle === 12;
	}
	if (granularity === 'second') options.second = '2-digit';

	return options;
}

/**
 * The order of the segments and the text between them, taken from the locale.
 *
 * `formatToParts` is the whole point: it is what makes `dd/mm/yyyy`, `mm/dd/yyyy` and
 * `yyyy-mm-dd` fall out of one implementation. A hardcoded order is correct in exactly one
 * country.
 */
export function buildParts(
	locale: string | undefined,
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): BrnDateFieldPart[] {
	const formatter = new Intl.DateTimeFormat(locale, dateFormatOptions(granularity, hourCycle));
	// A reference instant with two-digit values everywhere, so no part is dropped or shortened.
	const reference = new Date(2026, 10, 25, 13, 45, 56);

	const parts: BrnDateFieldPart[] = [];
	for (const part of formatter.formatToParts(reference)) {
		if (part.type === 'literal') {
			parts.push({ kind: 'literal', text: part.value });
			continue;
		}
		if (isSegmentType(part.type)) parts.push({ kind: 'segment', type: part.type });
	}

	return parts;
}

function isSegmentType(type: string): type is BrnDateSegmentType {
	return (
		type === 'year' ||
		type === 'month' ||
		type === 'day' ||
		type === 'hour' ||
		type === 'minute' ||
		type === 'second' ||
		type === 'dayPeriod'
	);
}

/** The segments that must all be filled before the field has a value at all. */
export function requiredSegments(
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): BrnDateSegmentType[] {
	const required: BrnDateSegmentType[] = ['year', 'month', 'day'];
	if (granularity !== 'day') {
		required.push('hour', 'minute');
		if (hourCycle === 12) required.push('dayPeriod');
	}
	if (granularity === 'second') required.push('second');
	return required;
}

export interface SegmentRange {
	readonly min: number;
	readonly max: number;
}

export function segmentRange(
	type: BrnDateSegmentType,
	values: BrnDateSegmentValues,
	hourCycle: BrnHourCycle,
): SegmentRange {
	switch (type) {
		case 'year':
			return { min: 1, max: 9999 };
		case 'month':
			return { min: 1, max: 12 };
		case 'day':
			return { min: 1, max: daysInMonth(values.year, values.month) };
		case 'hour':
			// 12-hour clocks run 1–12 and 24-hour clocks 0–23, which is the one place the two
			// modes differ in more than presentation.
			return hourCycle === 12 ? { min: 1, max: 12 } : { min: 0, max: 23 };
		case 'minute':
		case 'second':
			return { min: 0, max: 59 };
		case 'dayPeriod':
			return { min: 0, max: 1 };
	}
}

export function formatSegment(
	type: BrnDateSegmentType,
	values: BrnDateSegmentValues,
): string | null {
	if (type === 'dayPeriod') return values.dayPeriod;

	const value = values[type];
	if (value === null) return null;

	return String(value).padStart(segmentDigits(type), '0');
}

/**
 * 12 AM is midnight and 12 PM is noon: both are the exception, and `hour % 12` gets both
 * wrong. This is the single most common bug in a hand-written time field.
 */
export function to24Hour(hour: number, dayPeriod: 'AM' | 'PM' | null): number {
	if (dayPeriod === null) return hour;
	if (dayPeriod === 'AM') return hour === 12 ? 0 : hour;
	return hour === 12 ? 12 : hour + 12;
}

export function from24Hour(hour: number, hourCycle: BrnHourCycle): { hour: number; dayPeriod: 'AM' | 'PM' | null } {
	if (hourCycle === 24) return { hour, dayPeriod: null };

	const dayPeriod = hour >= 12 ? 'PM' : 'AM';
	const twelve = hour % 12 === 0 ? 12 : hour % 12;
	return { hour: twelve, dayPeriod };
}

/** The segments as a date, or null while any required one is still empty. */
export function segmentsToDate(
	values: BrnDateSegmentValues,
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): Date | null {
	for (const type of requiredSegments(granularity, hourCycle)) {
		const value = values[type];
		if (value === null) return null;

		// A segment can hold a number that is valid as far as its digits go but not as a value
		// — a lone 0 typed into a month, waiting for its second digit. That is not a date yet,
		// and saying so here keeps this in step with the field, which would otherwise resync
		// the segments from a value they do not agree with and wipe what was typed.
		if (type !== 'dayPeriod' && (value as number) < segmentRange(type, values, hourCycle).min) return null;
	}

	const year = values.year as number;
	const month = values.month as number;
	// A day left over from a longer month is clamped rather than rolled forward: 31 March
	// becoming 1 May because the month moved to April is not what anyone means.
	const day = Math.min(values.day as number, daysInMonth(year, month));

	const hour = granularity === 'day' ? 0 : to24Hour(values.hour as number, values.dayPeriod);
	const minute = granularity === 'day' ? 0 : (values.minute as number);
	const second = granularity === 'second' ? (values.second as number) : 0;

	const date = new Date(year, month - 1, day, hour, minute, second, 0);
	// Years under 100 are pushed into the 1900s by the Date constructor, which turns a typed
	// year of 0026 into 1926.
	date.setFullYear(year);

	return date;
}

export function dateToSegments(
	date: Date | null,
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): BrnDateSegmentValues {
	if (!date) return { ...EMPTY_SEGMENTS };

	const { hour, dayPeriod } = from24Hour(date.getHours(), hourCycle);

	return {
		year: date.getFullYear(),
		month: date.getMonth() + 1,
		day: date.getDate(),
		hour: granularity === 'day' ? null : hour,
		minute: granularity === 'day' ? null : date.getMinutes(),
		second: granularity === 'second' ? date.getSeconds() : null,
		dayPeriod: granularity === 'day' ? null : dayPeriod,
	};
}

export function clampToBounds(date: Date, min: Date | null, max: Date | null): Date {
	if (min && date.getTime() < min.getTime()) return new Date(min);
	if (max && date.getTime() > max.getTime()) return new Date(max);
	return date;
}

export function sameInstant(a: Date | null, b: Date | null): boolean {
	if (a === null || b === null) return a === b;
	return a.getTime() === b.getTime();
}

/**
 * What a typed digit does to a segment.
 *
 * `advance` says the segment cannot take another digit — either it is full, or a second digit
 * could only make it invalid. Typing 4 into a month means April and moves on; typing 1 waits,
 * because 10, 11 and 12 are still possible.
 */
export interface TypedDigit {
	readonly value: number;
	readonly buffer: string;
	readonly advance: boolean;
}

export function applyDigit(
	buffer: string,
	digit: string,
	range: SegmentRange,
	digits: number,
): TypedDigit {
	const appended = buffer + digit;
	const candidate = Number.parseInt(appended, 10);

	// Too big with the digit appended: start the segment again from this digit, so typing 9
	// then 9 in a month gives September twice rather than nothing.
	if (candidate > range.max) {
		const restarted = Number.parseInt(digit, 10);
		if (restarted > range.max) return { value: range.max, buffer: '', advance: true };
		return {
			value: restarted,
			buffer: digit,
			advance: restarted * 10 > range.max || digit.length >= digits,
		};
	}

	return {
		value: candidate,
		buffer: appended,
		advance: appended.length >= digits || candidate * 10 > range.max,
	};
}

/**
 * The characters that mean "next segment".
 *
 * People type the separators they see — `3/14/2027`, `14.03.2027`, `16:35`. Swallowing them
 * is the difference between a field that takes dictation and one that has to be learned.
 */
export function isSeparatorKey(key: string): boolean {
	return key === '/' || key === '-' || key === '.' || key === ':' || key === ',' || key === ' ';
}

/**
 * Read a pasted date.
 *
 * Deliberately not `Date.parse`: that is lenient in ways nobody wants (it will happily read
 * `14` as the year 2014) and it only knows Gregorian dates in a handful of shapes. Pulling the
 * numbers out and placing them by position handles the two things people actually paste — an
 * ISO timestamp from a system, and a date in the shape the field itself displays.
 *
 * Returns null when the text does not produce a value every segment can hold, since a
 * half-understood paste is worse than none.
 */
export function parsePasted(
	text: string,
	order: BrnDateSegmentType[],
	hourCycle: BrnHourCycle,
): Partial<BrnDateSegmentValues> | null {
	const trimmed = text.trim();
	if (!trimmed) return null;

	const result: Partial<BrnDateSegmentValues> = {};
	let rest = trimmed;

	// ISO first, whatever the field's own order is: 2027-03-14 means year, month, day
	// everywhere it is written, and placing those by the field's order would read it as
	// 14 March in a day-first locale.
	const iso = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(trimmed);
	if (iso) {
		result.year = Number.parseInt(iso[1], 10);
		result.month = Number.parseInt(iso[2], 10);
		result.day = Number.parseInt(iso[3], 10);
		rest = trimmed.slice(iso.index + iso[0].length);
	}

	const time = /(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(rest);
	if (time) {
		result.hour = Number.parseInt(time[1], 10);
		result.minute = Number.parseInt(time[2], 10);
		if (time[3] !== undefined) result.second = Number.parseInt(time[3], 10);
		rest = rest.slice(0, time.index) + rest.slice(time.index + time[0].length);
	}

	if (!iso) {
		// No ISO date, so the numbers left over are in the order this field shows them.
		const numbers = rest.match(/\d+/g) ?? [];
		const dateSegments = order.filter((type) => type === 'year' || type === 'month' || type === 'day');
		if (numbers.length < dateSegments.length) return null;

		dateSegments.forEach((type, index) => {
			result[type] = Number.parseInt(numbers[index], 10);
		});
	}

	const period = /\b(am|pm)\b/i.exec(trimmed);
	if (period) result.dayPeriod = period[1].toUpperCase() as 'AM' | 'PM';

	// A pasted 24-hour time into a 12-hour field is still a time the user meant.
	if (hourCycle === 12 && result.hour !== undefined && result.hour !== null && !period) {
		const converted = from24Hour(result.hour, 12);
		result.hour = converted.hour;
		result.dayPeriod = converted.dayPeriod;
	}
	if (hourCycle === 24 && result.dayPeriod) {
		result.hour = to24Hour(result.hour ?? 0, result.dayPeriod);
		delete result.dayPeriod;
	}

	// Every number has to fit the segment it landed in, or the paste was not understood.
	const merged: BrnDateSegmentValues = { ...EMPTY_SEGMENTS, ...result };
	for (const [type, value] of Object.entries(result)) {
		if (type === 'dayPeriod' || value === undefined || value === null) continue;

		const range = segmentRange(type as BrnDateSegmentType, merged, hourCycle);
		if ((value as number) < range.min || (value as number) > range.max) return null;
	}

	return result;
}
