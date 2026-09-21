/**
 * Segment maths for the date field, kept free of Angular so it can be reasoned about — and
 * checked — on its own. Everything here is a pure function over plain values.
 */
import type {
	BrnCalendarSystem,
	BrnDateFieldPart,
	BrnDateGranularity,
	BrnDateSegmentType,
	BrnDayNumber,
	BrnHourCycle,
	BrnInstant,
} from '../calendar-system/brn-calendar-system';

/**
 * What a date field holds: a day on its own, or a day with a time.
 *
 * A union rather than always an instant, so a date-only field hands back the plain number it
 * is about, and callers who only ever want a date are not made to carry a time of zero.
 */
export type BrnDateValue = BrnDayNumber | BrnInstant;

export function dayOf(value: BrnDateValue): BrnDayNumber {
	return typeof value === 'number' ? value : value.day;
}

export function secondsOf(value: BrnDateValue): number {
	return typeof value === 'number' ? 0 : value.time;
}

// The vocabulary lives with the calendar system, since the system decides what the segments
// are; it is re-exported here so callers of the field have one place to import from.
export type {
	BrnDateFieldPart,
	BrnDateGranularity,
	BrnDateSegmentType,
	BrnHourCycle,
} from '../calendar-system/brn-calendar-system';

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

/**
 * How long the period a month segment is pointing at runs.
 *
 * A month segment addresses a period, which in a Realms year may be a one-day festival. With
 * the year or the period still unknown, the longest period in a sample year is used, so the
 * day the user is about to type is not rejected before the rest of the date exists.
 */
export function daysInPeriod(system: BrnCalendarSystem, year: number | null, month: number | null): number {
	const periods = system.periods(year ?? system.toParts(system.today()).year);
	const longest = () => periods.reduce((max, period) => Math.max(max, period.length), 0);
	if (month === null) return longest();

	// A month segment mid-type holds a number that is not a period yet — a lone 0 waiting for
	// its second digit. Treating that as a one-day period would clamp the day the user has
	// already typed down to the 1st, and it would not come back.
	return periods[month - 1]?.length ?? longest();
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
	system: BrnCalendarSystem,
	type: BrnDateSegmentType,
	values: BrnDateSegmentValues,
	hourCycle: BrnHourCycle,
): SegmentRange {
	switch (type) {
		case 'year':
			return { min: 1, max: 9999 };
		case 'month':
			// However many periods that year has: twelve in a Gregorian one, eighteen in a
			// Realms one that counts its festivals.
			return { min: 1, max: system.periods(values.year ?? system.toParts(system.today()).year).length };
		case 'day':
			return { min: 1, max: daysInPeriod(system, values.year, values.month) };
		case 'hour':
			// 12-hour clocks run 1–12 and 24-hour clocks 0 to one less than the day is long,
			// which is the one place the two modes differ in more than presentation.
			return hourCycle === 12 ? { min: 1, max: 12 } : { min: 0, max: system.hoursInDay - 1 };
		case 'minute':
			return { min: 0, max: system.minutesInHour - 1 };
		case 'second':
			return { min: 0, max: system.secondsInMinute - 1 };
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

/**
 * A date value from the segments, or null while any required one is still empty or holds
 * something that is not yet a value.
 *
 * Date-only fields give back a bare day number; anything with time gives an instant, because
 * a value that carries a time should not pretend to be just a day.
 */
export function segmentsToValue(
	system: BrnCalendarSystem,
	values: BrnDateSegmentValues,
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): BrnDateValue | null {
	for (const type of requiredSegments(granularity, hourCycle)) {
		const value = values[type];
		if (value === null) return null;

		// A segment can hold a number that is valid as far as its digits go but not as a value
		// — a lone 0 typed into a month, waiting for its second digit. That is not a date yet,
		// and saying so here keeps this in step with the field, which would otherwise resync
		// the segments from a value they do not agree with and wipe what was typed.
		if (type !== 'dayPeriod' && (value as number) < segmentRange(system, type, values, hourCycle).min) return null;
	}

	const year = values.year as number;
	const month = values.month as number;
	// A day left over from a longer period is clamped rather than rolled forward: 31 March
	// becoming 1 May because the month moved to April is not what anyone means.
	const day = Math.min(values.day as number, daysInPeriod(system, year, month));

	const dayNumber = system.fromParts({ year, period: month - 1, day });
	if (granularity === 'day') return dayNumber;

	const hour = to24Hour(values.hour as number, values.dayPeriod);
	const minute = values.minute as number;
	const second = granularity === 'second' ? (values.second as number) : 0;

	return {
		day: dayNumber,
		time: (hour * system.minutesInHour + minute) * system.secondsInMinute + second,
	};
}

export function valueToSegments(
	system: BrnCalendarSystem,
	value: BrnDateValue | null,
	granularity: BrnDateGranularity,
	hourCycle: BrnHourCycle,
): BrnDateSegmentValues {
	if (value === null) return { ...EMPTY_SEGMENTS };

	const parts = system.toParts(dayOf(value));
	const seconds = secondsOf(value);

	const hour24 = Math.floor(seconds / (system.minutesInHour * system.secondsInMinute));
	const { hour, dayPeriod } = from24Hour(hour24, hourCycle);

	return {
		year: parts.year,
		month: parts.period + 1,
		day: parts.day,
		hour: granularity === 'day' ? null : hour,
		minute: granularity === 'day' ? null : Math.floor(seconds / system.secondsInMinute) % system.minutesInHour,
		second: granularity === 'second' ? seconds % system.secondsInMinute : null,
		dayPeriod: granularity === 'day' ? null : dayPeriod,
	};
}

export function clampToBounds(
	value: BrnDateValue,
	min: BrnDateValue | null,
	max: BrnDateValue | null,
): BrnDateValue {
	if (min !== null && compareValues(value, min) < 0) return min;
	if (max !== null && compareValues(value, max) > 0) return max;
	return value;
}

/** Day first, then time — which is just two subtractions, because both are numbers. */
export function compareValues(a: BrnDateValue, b: BrnDateValue): number {
	return dayOf(a) - dayOf(b) || secondsOf(a) - secondsOf(b);
}

export function sameValue(a: BrnDateValue | null, b: BrnDateValue | null): boolean {
	if (a === null || b === null) return a === b;
	return compareValues(a, b) === 0;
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
	system: BrnCalendarSystem,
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

		const range = segmentRange(system, type as BrnDateSegmentType, merged, hourCycle);
		if ((value as number) < range.min || (value as number) > range.max) return null;
	}

	return result;
}
