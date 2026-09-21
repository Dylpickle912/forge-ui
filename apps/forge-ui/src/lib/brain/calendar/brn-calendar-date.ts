/**
 * Date helpers for the calendar.
 *
 * Every one of these treats a `Date` as a local calendar day and never touches the time
 * fields, because a calendar is about days, not instants. Comparing two dates that differ only
 * in their time is the classic way a "today" highlight or a selected day quietly stops
 * matching, so everything here goes through {@link startOfDay} or {@link isSameDay}.
 */

/** Sunday is 0, matching `Date.prototype.getDay`. */
export type BrnWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export function startOfDay(date: Date): Date {
	const copy = new Date(date);
	copy.setHours(0, 0, 0, 0);
	return copy;
}

export function isSameDay(a: Date | null | undefined, b: Date | null | undefined): boolean {
	if (!a || !b) return false;
	return (
		a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
	);
}

export function isSameMonth(a: Date | null | undefined, b: Date | null | undefined): boolean {
	if (!a || !b) return false;
	return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function startOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}

/**
 * Day 0 of the next month is the last day of this one, which avoids having to know how long
 * any given month is — including February in a leap year.
 */
export function endOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

/**
 * Add days by constructing a new date rather than mutating, so month and year roll over on
 * their own and the result is always a real calendar day.
 */
export function addDays(date: Date, amount: number): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

/**
 * Add months, clamping the day to the target month's length.
 *
 * Without the clamp, 31 January plus one month is 3 March, because the Date constructor rolls
 * the overflow forward. Every calendar that has ever skipped February has this bug.
 */
export function addMonths(date: Date, amount: number): Date {
	const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
	const lastDay = endOfMonth(target).getDate();
	target.setDate(Math.min(date.getDate(), lastDay));
	return target;
}

/** Days from `weekStartsOn` back to this date's weekday. */
export function startOfWeek(date: Date, weekStartsOn: BrnWeekday): Date {
	const diff = (date.getDay() - weekStartsOn + 7) % 7;
	return addDays(date, -diff);
}

export function isBefore(a: Date, b: Date): boolean {
	return startOfDay(a).getTime() < startOfDay(b).getTime();
}

export function isAfter(a: Date, b: Date): boolean {
	return startOfDay(a).getTime() > startOfDay(b).getTime();
}

/** Inclusive at both ends; a null bound means unbounded on that side. */
export function isWithin(date: Date, min: Date | null, max: Date | null): boolean {
	if (min && isBefore(date, min)) return false;
	if (max && isAfter(date, max)) return false;
	return true;
}

/** One cell in the month grid. */
export interface BrnCalendarDay {
	date: Date;
	/** False for the leading and trailing days borrowed from the neighbouring months. */
	inMonth: boolean;
	isToday: boolean;
}

/**
 * The grid for a month: whole weeks, starting on `weekStartsOn`, padded from the months either
 * side so every row has seven cells.
 *
 * Always six rows. A month can genuinely span four to six weeks, and letting the grid change
 * height makes the whole calendar — and anything below it in a popover — jump as you page
 * through. A fixed six rows costs one row of padding and keeps the surface still.
 */
export function monthGrid(month: Date, weekStartsOn: BrnWeekday, today: Date = new Date()): BrnCalendarDay[][] {
	const first = startOfWeek(startOfMonth(month), weekStartsOn);
	const weeks: BrnCalendarDay[][] = [];

	for (let week = 0; week < 6; week++) {
		const days: BrnCalendarDay[] = [];
		for (let day = 0; day < 7; day++) {
			const date = addDays(first, week * 7 + day);
			days.push({
				date,
				inMonth: isSameMonth(date, month),
				isToday: isSameDay(date, today),
			});
		}
		weeks.push(days);
	}

	return weeks;
}

/** Weekday names in display order, localised, for the grid header. */
export function weekdayNames(
	weekStartsOn: BrnWeekday,
	locale: string | undefined,
	format: 'short' | 'narrow' = 'short',
): string[] {
	const formatter = new Intl.DateTimeFormat(locale, { weekday: format });
	// Any week will do; this one starts on a Sunday, so index maps straight to getDay().
	const reference = new Date(2023, 0, 1);
	return Array.from({ length: 7 }, (_, i) => formatter.format(addDays(reference, (weekStartsOn + i) % 7)));
}
