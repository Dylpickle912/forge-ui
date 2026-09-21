import {
	BrnCalendarSystem,
	BrnDateFieldPart,
	BrnDateGranularity,
	BrnDateParts,
	BrnDateSegmentType,
	BrnDayNumber,
	BrnHourCycle,
	BrnYearPeriod,
	mod,
} from './brn-calendar-system';

const MS_PER_DAY = 86_400_000;

/** 1970-01-01 is day 0, which makes conversion to and from a `Date` a division. */
const EPOCH_YEAR = 1970;
/** 1970-01-01 was a Thursday, and this calendar counts weekdays from Sunday. */
const EPOCH_WEEKDAY = 4;

/**
 * The calendar almost everyone means, as one implementation of {@link BrnCalendarSystem}
 * rather than as an assumption spread through every element.
 *
 * This is the only place `Intl` and `Date` are allowed to appear in the date elements. An
 * `Intl` call anywhere else is a Gregorian fact leaking into code meant to work for any
 * calendar.
 *
 * All the `Date` arithmetic here goes through UTC. Local-time arithmetic would put the day
 * boundary an hour out twice a year, which is exactly the bug day numbers exist to avoid.
 */
export class BrnGregorianCalendar implements BrnCalendarSystem {
	public readonly id: string = 'gregorian';
	public readonly weekLength: number = 7;
	public readonly hoursInDay: number = 24;
	public readonly minutesInHour: number = 60;
	public readonly secondsInMinute: number = 60;

	constructor(private readonly _locale?: string) {}

	public periods(year: number): readonly BrnYearPeriod[] {
		return Array.from({ length: 12 }, (_, month) => ({
			name: this._monthName(year, month, 'long'),
			length: daysInGregorianMonth(year, month),
			intercalary: false,
		}));
	}

	public daysInYear(year: number): number {
		return isLeapYear(year) ? 366 : 365;
	}

	public toParts(day: BrnDayNumber): BrnDateParts {
		const date = new Date(day * MS_PER_DAY);
		return {
			year: date.getUTCFullYear(),
			period: date.getUTCMonth(),
			day: date.getUTCDate(),
		};
	}

	public fromParts(parts: BrnDateParts): BrnDayNumber {
		// A day past the end of its month clamps rather than rolling into the next one, which
		// is what every other part of the library does with 31 April.
		const length = daysInGregorianMonth(parts.year, parts.period);
		const day = Math.min(Math.max(parts.day, 1), length);

		return Math.floor(Date.UTC(parts.year, parts.period, day) / MS_PER_DAY);
	}

	public dayOfWeek(day: BrnDayNumber): number {
		return mod(day + EPOCH_WEEKDAY, this.weekLength);
	}

	public weekdayName(index: number, format: 'short' | 'long' = 'short'): string {
		// Any Sunday will do as an anchor; 2023-01-01 was one.
		const sunday = Date.UTC(2023, 0, 1) / MS_PER_DAY;
		return new Intl.DateTimeFormat(this._locale, { weekday: format, timeZone: 'UTC' }).format(
			new Date((sunday + index) * MS_PER_DAY),
		);
	}

	public formatYear(year: number): string {
		return String(year);
	}

	public formatPeriod(year: number, period: number): string {
		return `${this._monthName(year, period, 'long')} ${year}`;
	}

	public formatDate(day: BrnDayNumber): string {
		return new Intl.DateTimeFormat(this._locale, {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
			timeZone: 'UTC',
		}).format(new Date(day * MS_PER_DAY));
	}

	/**
	 * The segment order and the separators, from the locale.
	 *
	 * `formatToParts` is what makes dd/mm/yyyy, mm/dd/yyyy and yyyy-mm-dd fall out of one
	 * implementation. A hardcoded order is correct in exactly one country.
	 */
	public fieldParts(granularity: BrnDateGranularity, hourCycle: BrnHourCycle): readonly BrnDateFieldPart[] {
		const options: Intl.DateTimeFormatOptions = {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			timeZone: 'UTC',
		};
		if (granularity !== 'day') {
			options.hour = '2-digit';
			options.minute = '2-digit';
			options.hour12 = hourCycle === 12;
		}
		if (granularity === 'second') options.second = '2-digit';

		// A reference instant with two digits everywhere, so no part is shortened or dropped.
		const reference = new Date(Date.UTC(2026, 10, 25, 13, 45, 56));

		const parts: BrnDateFieldPart[] = [];
		for (const part of new Intl.DateTimeFormat(this._locale, options).formatToParts(reference)) {
			if (part.type === 'literal') {
				parts.push({ kind: 'literal', text: part.value });
			} else if (isSegmentType(part.type)) {
				parts.push({ kind: 'segment', type: part.type });
			}
		}

		return parts;
	}

	public today(): BrnDayNumber {
		const now = new Date();
		// The local date, not the UTC one: "today" is the day the user is having.
		return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / MS_PER_DAY);
	}

	private _monthName(year: number, month: number, format: 'long' | 'short'): string {
		return new Intl.DateTimeFormat(this._locale, { month: format, timeZone: 'UTC' }).format(
			new Date(Date.UTC(year, month, 1)),
		);
	}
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

export function isLeapYear(year: number): boolean {
	return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInGregorianMonth(year: number, month: number): number {
	// Day 0 of the next month is the last day of this one, so February works itself out.
	return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

// ---------------------------------------------------------------- Date adapters

/**
 * A `Date` as a day number, read in local time.
 *
 * Local, because a `Date` a caller holds came from a calendar or a form in their timezone, and
 * reading it as UTC would move it a day for anyone west of Greenwich.
 */
export function dayFromDate(date: Date): BrnDayNumber {
	return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY);
}

/** A day number back as a local-midnight `Date`, for callers still holding dates. */
export function dateFromDay(day: BrnDayNumber): Date {
	const utc = new Date(day * MS_PER_DAY);
	return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
}
