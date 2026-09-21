import {
	BrnCalendarSystem,
	BrnDateFieldPart,
	BrnDateGranularity,
	BrnDateParts,
	BrnDayNumber,
	BrnHourCycle,
	BrnYearPeriod,
	dayOfYearFromParts,
	mod,
	partsFromDayOfYear,
	startOfYear,
} from '@forge-ui';

/**
 * The Calendar of Harptos — the Forgotten Realms calendar — written entirely outside the
 * library, which is the point of it being here.
 *
 * It is the awkward case the calendar-system interface exists for:
 *
 * - twelve months of exactly thirty days, so no month-length rules at all;
 * - five festival days that belong to no month and sit between them;
 * - Shieldmeet, a sixth festival that only happens every fourth year;
 * - tendays rather than weeks, so the grid is ten columns wide;
 * - years counted in Dalereckoning.
 *
 * Nothing here touches `Date` or `Intl`, because neither has heard of Mirtul.
 */

const MONTH = (name: string): BrnYearPeriod => ({ name, length: 30, intercalary: false });
const FESTIVAL = (name: string, length = 1): BrnYearPeriod => ({ name, length, intercalary: true });

/** Day 0 is 1 Hammer, 1 DR. */
const EPOCH_YEAR = 1;

const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth'];

export class HarptosCalendar implements BrnCalendarSystem {
	public readonly id: string = 'harptos';
	/** A tenday, not a week. */
	public readonly weekLength: number = 10;
	public readonly hoursInDay: number = 24;
	public readonly minutesInHour: number = 60;
	public readonly secondsInMinute: number = 60;

	public periods(year: number): readonly BrnYearPeriod[] {
		return [
			MONTH('Hammer'),
			FESTIVAL('Midwinter'),
			MONTH('Alturiak'),
			MONTH('Ches'),
			MONTH('Tarsakh'),
			FESTIVAL('Greengrass'),
			MONTH('Mirtul'),
			MONTH('Kythorn'),
			MONTH('Flamerule'),
			FESTIVAL('Midsummer'),
			// A period of length 0 is a period that does not happen this year, which is how a
			// festival held every fourth year is expressed without a special case anywhere else.
			FESTIVAL('Shieldmeet', isShieldmeetYear(year) ? 1 : 0),
			MONTH('Eleasis'),
			MONTH('Eleint'),
			FESTIVAL('Highharvestide'),
			MONTH('Marpenoth'),
			MONTH('Uktar'),
			FESTIVAL('The Feast of the Moon'),
			MONTH('Nightal'),
		];
	}

	public daysInYear(year: number): number {
		// Twelve thirty-day months, five festivals, and Shieldmeet every fourth year.
		return 365 + (isShieldmeetYear(year) ? 1 : 0);
	}

	public toParts(day: BrnDayNumber): BrnDateParts {
		let year = EPOCH_YEAR;
		let remaining = day;

		// Walk to the year, rather than solving for it: the leap rule lives in daysInYear and
		// nowhere else, and a Realms date is never far enough from the epoch for this to matter.
		while (remaining < 0) {
			year -= 1;
			remaining += this.daysInYear(year);
		}
		while (remaining >= this.daysInYear(year)) {
			remaining -= this.daysInYear(year);
			year += 1;
		}

		return partsFromDayOfYear(this, year, remaining);
	}

	public fromParts(parts: BrnDateParts): BrnDayNumber {
		return startOfYear(this, parts.year, EPOCH_YEAR) + dayOfYearFromParts(this, parts);
	}

	public dayOfWeek(day: BrnDayNumber): number {
		// Tendays run unbroken through the festival days, so this is the whole rule.
		return mod(day, this.weekLength);
	}

	public weekdayName(index: number, format: 'short' | 'long' = 'short'): string {
		const name = ORDINALS[index] ?? String(index + 1);
		return format === 'long' ? `${name} day` : name.slice(0, 3);
	}

	public formatYear(year: number): string {
		return `${year} DR`;
	}

	public formatPeriod(year: number, period: number): string {
		const periods = this.periods(year);
		return `${periods[period]?.name ?? ''} ${this.formatYear(year)}`;
	}

	public formatDate(day: BrnDayNumber): string {
		const parts = this.toParts(day);
		const period = this.periods(parts.year)[parts.period];

		// A festival is a day in its own right — "Midwinter, 1492 DR", not "Midwinter 1".
		return period.intercalary
			? `${period.name}, ${this.formatYear(parts.year)}`
			: `${parts.day} ${period.name}, ${this.formatYear(parts.year)}`;
	}

	/**
	 * Day, then period, then year — the way a Realms date is written and said: "15 Mirtul,
	 * 1492 DR". Nothing here asks Intl, which has never heard of Mirtul.
	 */
	public fieldParts(granularity: BrnDateGranularity, hourCycle: BrnHourCycle): readonly BrnDateFieldPart[] {
		const parts: BrnDateFieldPart[] = [
			{ kind: 'segment', type: 'day' },
			{ kind: 'literal', text: ' ' },
			{ kind: 'segment', type: 'month' },
			{ kind: 'literal', text: ', ' },
			{ kind: 'segment', type: 'year' },
			{ kind: 'literal', text: ' DR' },
		];

		if (granularity !== 'day') {
			parts.push(
				{ kind: 'literal', text: '  ' },
				{ kind: 'segment', type: 'hour' },
				{ kind: 'literal', text: ':' },
				{ kind: 'segment', type: 'minute' },
			);
			if (granularity === 'second') {
				parts.push({ kind: 'literal', text: ':' }, { kind: 'segment', type: 'second' });
			}
			if (hourCycle === 12) {
				parts.push({ kind: 'literal', text: ' ' }, { kind: 'segment', type: 'dayPeriod' });
			}
		}

		return parts;
	}

	public today(): BrnDayNumber {
		// The Realms are famously 1492 DR, and a demo wants a fixed day rather than one that
		// drifts with the machine clock.
		return this.fromParts({ year: 1492, period: 6, day: 15 });
	}
}

export function isShieldmeetYear(year: number): boolean {
	return mod(year, 4) === 0;
}
