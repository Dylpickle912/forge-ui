/**
 * Time-of-day maths, kept free of Angular so it can be reasoned about — and checked — on its
 * own. Everything here is a pure function over plain values.
 */
import type { BrnCalendarSystem, BrnHourCycle } from '../calendar-system/brn-calendar-system';
import { type BrnDateSegmentValues, EMPTY_SEGMENTS, formatSegment, from24Hour } from '../date-field/brn-date-field-parts';

/** A time of day, in seconds from the start of it. How long a day runs is the system's to say. */
export type BrnTimeOfDay = number;

export type BrnTimeGranularity = 'minute' | 'second';

export function clampTime(
	value: BrnTimeOfDay,
	min: BrnTimeOfDay | null,
	max: BrnTimeOfDay | null,
): BrnTimeOfDay {
	if (min !== null && value < min) return min;
	if (max !== null && value > max) return max;
	return value;
}

export function secondsToSegments(
	system: BrnCalendarSystem,
	value: BrnTimeOfDay | null,
	granularity: BrnTimeGranularity,
	hourCycle: BrnHourCycle,
): BrnDateSegmentValues {
	if (value === null) return { ...EMPTY_SEGMENTS };

	const { hour, dayPeriod } = from24Hour(
		Math.floor(value / (system.minutesInHour * system.secondsInMinute)),
		hourCycle,
	);

	return {
		...EMPTY_SEGMENTS,
		hour,
		minute: Math.floor(value / system.secondsInMinute) % system.minutesInHour,
		second: granularity === 'second' ? value % system.secondsInMinute : null,
		dayPeriod,
	};
}

/** A time as text, in the shape the system lays out for it. */
export function formatTime(
	system: BrnCalendarSystem,
	value: BrnTimeOfDay,
	granularity: BrnTimeGranularity,
	hourCycle: BrnHourCycle,
): string {
	const values = secondsToSegments(system, value, granularity, hourCycle);
	const all = system.fieldParts(granularity, hourCycle);
	const first = all.findIndex((part) => part.kind === 'segment' && part.type === 'hour');

	return all
		.slice(first < 0 ? 0 : first)
		.map((part) => (part.kind === 'literal' ? part.text : (formatSegment(part.type, values) ?? '')))
		.join('');
}

export function localeHourCycle(locale: string | undefined): BrnHourCycle {
	try {
		const parts = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).formatToParts(new Date(2026, 0, 1, 13));
		return parts.some((part) => part.type === 'dayPeriod') ? 12 : 24;
	} catch {
		return 24;
	}
}
