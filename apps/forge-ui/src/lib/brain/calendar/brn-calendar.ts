import {
	booleanAttribute,
	computed,
	Directive,
	forwardRef,
	inject,
	input,
	model,
	output,
	signal,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
	BRN_CALENDAR_SYSTEM,
	type BrnCalendarSystem,
	type BrnDayNumber,
	mod,
} from '../calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../calendar-system/brn-gregorian-calendar';

/** One cell of the grid. */
export interface BrnCalendarCell {
	readonly day: BrnDayNumber;
	/** The number shown in the cell, 1-based within its own period. */
	readonly dayOfPeriod: number;
	/** False for the padding days either side of the displayed period. */
	readonly inPeriod: boolean;
	readonly isToday: boolean;
	/** True for a day outside the ordinary run of months, like a festival. */
	readonly intercalary: boolean;
}

/**
 * Headless calendar: a grid of one period, with a full keyboard contract.
 *
 * Dates are day numbers, and the calendar itself knows no calendar facts: how long a year is,
 * how many periods it has, how long a week runs and what any of them are called all come from
 * the injected {@link BrnCalendarSystem}. That is what lets it draw a Gregorian month of
 * seven-day weeks and a Realms month of tendays with festival days in it, from one
 * implementation.
 *
 * The grid is one tab stop, not thirty-one. Tab reaches the calendar and the arrow keys move
 * within it — a month of individually tabbable days would take forty presses to get past.
 *
 * Moving focus does not select. A calendar is usually one of several controls in a form, and
 * selecting on arrow would mean a user tabbing through could not look at a date without
 * choosing it.
 */
@Directive({
	selector: '[brnCalendar]',
	exportAs: 'brnCalendar',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnCalendar),
			multi: true,
		},
	],
	host: {
		role: 'application',
		'[attr.aria-disabled]': 'disabled() || null',
	},
})
export class BrnCalendar implements ControlValueAccessor {
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	public readonly value = model<BrnDayNumber | null>(null);

	public readonly min = input<BrnDayNumber | null>(null);
	public readonly max = input<BrnDayNumber | null>(null);
	/** Which day of the week the grid starts on, 0-based within the system's week. */
	public readonly weekStartsOn = input<number>(1);
	public readonly locale = input<string | undefined>(undefined);

	/**
	 * The calendar this grid is drawn in.
	 *
	 * An input as well as a token, because a page may well show two calendars in different
	 * systems — a campaign date beside a real one — and a provider cannot say that.
	 */
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);

	/**
	 * A span to mark, for a calendar being used to pick a range.
	 *
	 * Inputs rather than a second component: a range calendar is the same grid with three more
	 * things known about each cell, and a separate one would be the same file with the
	 * selection rules changed.
	 */
	public readonly rangeStart = input<BrnDayNumber | null>(null);
	public readonly rangeEnd = input<BrnDayNumber | null>(null);

	/** Emits the day under the pointer, so a range can be shaded before its end is committed. */
	public readonly dayHovered = output<BrnDayNumber | null>();

	/** Called per day; return true to make that day unselectable. */
	public readonly dateDisabled = input<((day: BrnDayNumber) => boolean) | null>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<BrnDayNumber | null>();
	/** The first day of the period now on screen. */
	public readonly periodChanged = output<BrnDayNumber>();

	/**
	 * The system in force: an explicit one, then a provided one, then Gregorian in the
	 * calendar's own locale — so the common case needs no configuration at all.
	 */
	public readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	/** Recomputed only when the day rolls over, so "today" cannot go stale in a long session. */
	private readonly _today = signal<BrnDayNumber | null>(null);
	public readonly today = computed(() => this._today() ?? this.system().today());

	/**
	 * The period on screen, as its first day. It opens on whatever is being edited — the
	 * chosen day, the start of a range, or today. Separate from the value, because a user paging
	 * through has not chosen anything yet, and because the grid has to show something before a
	 * value exists.
	 */
	private readonly _periodStart = signal<BrnDayNumber | null>(null);
	public readonly periodStart = computed(
		() => this._periodStart() ?? this._startOfPeriod(this.value() ?? this.rangeStart() ?? this.today()),
	);

	public readonly periodParts = computed(() => this.system().toParts(this.periodStart()));
	public readonly periodLabel = computed(() => {
		const parts = this.periodParts();
		return this.system().formatPeriod(parts.year, parts.period);
	});

	/** Kept under the old name so callers reading a heading do not have to care. */
	public readonly monthLabel = this.periodLabel;

	/**
	 * The day the arrow keys are on. It is also the only day in the tab order, so returning to
	 * the calendar lands where the user left rather than back at the first of the period.
	 */
	private readonly _focused = signal<BrnDayNumber | null>(null);
	public readonly focusedDay = computed(() => {
		const explicit = this._focused();
		if (explicit !== null) return explicit;

		const value = this.value();
		if (value !== null && this._isInPeriod(value)) return value;

		// Prefer today when the displayed period contains it, so an untouched calendar opens on
		// the day the user is most likely to want.
		const today = this.today();
		if (this._isInPeriod(today)) return today;

		return this.periodStart();
	});

	public readonly weekdays = computed(() => {
		const system = this.system();
		const start = mod(this.weekStartsOn(), system.weekLength);
		return Array.from({ length: system.weekLength }, (_, index) =>
			system.weekdayName(mod(start + index, system.weekLength)),
		);
	});

	/**
	 * The grid: whole weeks, padded from the periods either side.
	 *
	 * The row count is fixed for the whole year rather than fitted to each period, because a
	 * grid that changes height makes the calendar — and anything below it in a popover — jump
	 * as you page. It is derived rather than hardcoded at six: a year of thirty-day periods
	 * read in tendays needs four rows, and a Gregorian year needs six, from the same sum.
	 */
	public readonly weeks = computed<BrnCalendarCell[][]>(() => {
		const system = this.system();
		const start = this.periodStart();
		const parts = system.toParts(start);
		const periods = system.periods(parts.year);

		const offset = mod(system.dayOfWeek(start) - mod(this.weekStartsOn(), system.weekLength), system.weekLength);
		const longest = periods.reduce((max, period) => Math.max(max, period.length), 0);
		const rows = Math.ceil((system.weekLength - 1 + longest) / system.weekLength);

		const first = start - offset;
		const today = this.today();

		return Array.from({ length: rows }, (_, row) =>
			Array.from({ length: system.weekLength }, (_, column) => {
				const day = first + row * system.weekLength + column;
				const dayParts = system.toParts(day);
				const inPeriod = dayParts.year === parts.year && dayParts.period === parts.period;

				return {
					day,
					dayOfPeriod: dayParts.day,
					inPeriod,
					isToday: day === today,
					intercalary: system.periods(dayParts.year)[dayParts.period]?.intercalary ?? false,
				};
			}),
		);
	});

	public isSelected(day: BrnDayNumber): boolean {
		return this.value() === day || this.isRangeStart(day) || this.isRangeEnd(day);
	}

	public isRangeStart(day: BrnDayNumber): boolean {
		return this.rangeStart() !== null && this.rangeStart() === day;
	}

	public isRangeEnd(day: BrnDayNumber): boolean {
		return this.rangeEnd() !== null && this.rangeEnd() === day;
	}

	/** Strictly between the ends; the ends themselves are marked as ends. */
	public isInRange(day: BrnDayNumber): boolean {
		const start = this.rangeStart();
		const end = this.rangeEnd();
		if (start === null || end === null) return false;

		return day > start && day < end;
	}

	public isDisabled(day: BrnDayNumber): boolean {
		if (this.disabled()) return true;

		const min = this.min();
		const max = this.max();
		if (min !== null && day < min) return true;
		if (max !== null && day > max) return true;

		return this.dateDisabled()?.(day) ?? false;
	}

	/** The whole date as a sentence, for a cell's accessible name. */
	public describe(day: BrnDayNumber): string {
		return this.system().formatDate(day);
	}

	public select(day: BrnDayNumber | null): void {
		if (day === null) {
			this.value.set(null);
			this._onChange(null);
			this._onTouched();
			this.changed.emit(null);
			return;
		}

		if (this.isDisabled(day)) return;

		this.value.set(day);
		this._focused.set(day);
		this._onChange(day);
		this._onTouched();
		this.changed.emit(day);
	}

	// ---------------------------------------------------------------- moving

	public moveFocus(days: number): void {
		this._moveTo(this.focusedDay() + days);
	}

	/** One period forward or back, keeping the day within it where it exists. */
	public moveFocusPeriods(delta: number): void {
		const system = this.system();
		const parts = system.toParts(this.focusedDay());
		const target = this._stepPeriod(parts.year, parts.period, delta);
		if (!target) return;

		const length = system.periods(target.year)[target.period].length;
		this._moveTo(system.fromParts({ year: target.year, period: target.period, day: Math.min(parts.day, length) }));
	}

	public moveFocusToWeekEdge(edge: 'start' | 'end'): void {
		const system = this.system();
		const focused = this.focusedDay();
		const offset = mod(system.dayOfWeek(focused) - mod(this.weekStartsOn(), system.weekLength), system.weekLength);

		this._moveTo(edge === 'start' ? focused - offset : focused - offset + system.weekLength - 1);
	}

	public moveFocusToPeriodEdge(edge: 'start' | 'end'): void {
		const system = this.system();
		const parts = system.toParts(this.focusedDay());
		const length = system.periods(parts.year)[parts.period].length;

		this._moveTo(system.fromParts({ ...parts, day: edge === 'start' ? 1 : length }));
	}

	private _moveTo(day: BrnDayNumber): void {
		if (this.disabled()) return;

		this._focused.set(day);

		// Paging the view when focus leaves the period is what makes the arrows feel continuous
		// rather than stopping at the edge of the grid.
		if (!this._isInPeriod(day)) this._setPeriodStart(this._startOfPeriod(day));
	}

	public focusDay(day: BrnDayNumber): void {
		this._moveTo(day);
	}

	// ---------------------------------------------------------------- paging

	public goToPeriod(delta: number): void {
		const parts = this.periodParts();
		const target = this._stepPeriod(parts.year, parts.period, delta);
		if (!target) return;

		this._setPeriodStart(this.system().fromParts({ year: target.year, period: target.period, day: 1 }));
	}

	/** Kept under the old name, since a Gregorian period is a month. */
	public goToMonth(delta: number): void {
		this.goToPeriod(delta);
	}

	/** True when at least one day of the adjacent period is inside min/max. */
	public canGoToPeriod(delta: number): boolean {
		if (this.disabled()) return false;

		const parts = this.periodParts();
		const target = this._stepPeriod(parts.year, parts.period, delta);
		if (!target) return false;

		const system = this.system();
		const start = system.fromParts({ year: target.year, period: target.period, day: 1 });
		const end = start + system.periods(target.year)[target.period].length - 1;

		const min = this.min();
		const max = this.max();
		if (min !== null && end < min) return false;
		if (max !== null && start > max) return false;

		return true;
	}

	public canGoToMonth(delta: number): boolean {
		return this.canGoToPeriod(delta);
	}

	/**
	 * One period forward or back, crossing a year boundary when it runs off the end.
	 *
	 * A period of length 0 does not happen that year — Shieldmeet outside its leap year — so it
	 * is stepped over rather than shown as an empty grid.
	 */
	private _stepPeriod(year: number, period: number, delta: number): { year: number; period: number } | null {
		const system = this.system();
		let currentYear = year;
		let current = period;
		let steps = Math.abs(delta);
		const direction = Math.sign(delta);

		while (steps > 0) {
			current += direction;

			if (current < 0) {
				currentYear -= 1;
				current = system.periods(currentYear).length - 1;
			} else if (current >= system.periods(currentYear).length) {
				currentYear += 1;
				current = 0;
			}

			if (system.periods(currentYear)[current].length > 0) steps -= 1;
		}

		return { year: currentYear, period: current };
	}

	private _startOfPeriod(day: BrnDayNumber): BrnDayNumber {
		const system = this.system();
		return system.fromParts({ ...system.toParts(day), day: 1 });
	}

	private _isInPeriod(day: BrnDayNumber): boolean {
		const system = this.system();
		const a = system.toParts(day);
		const b = this.periodParts();
		return a.year === b.year && a.period === b.period;
	}

	private _setPeriodStart(day: BrnDayNumber): void {
		this._periodStart.set(day);
		this.periodChanged.emit(day);
	}

	public setPeriodStart(day: BrnDayNumber): void {
		this._setPeriodStart(this._startOfPeriod(day));
	}

	public markTouched(): void {
		this._onTouched();
	}

	// ---------------------------------------------------------------- forms

	private _onChange: (value: BrnDayNumber | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: BrnDayNumber | null): void {
		this.value.set(value);
		this._focused.set(null);
	}

	public registerOnChange(fn: (value: BrnDayNumber | null) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
