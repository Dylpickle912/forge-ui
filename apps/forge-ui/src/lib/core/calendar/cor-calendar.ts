import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
	addDays,
	addMonths,
	type CorCalendarDay,
	type CorWeekday,
	endOfMonth,
	isSameDay,
	isWithin,
	monthGrid,
	startOfDay,
	startOfMonth,
	startOfWeek,
	weekdayNames,
} from './cor-calendar-date';

/**
 * Headless calendar: a month grid with a full keyboard contract.
 *
 * The grid is one tab stop, not thirty-one. Tab reaches the calendar and the arrow keys move
 * within it — a month of individually tabbable days would take forty presses to get past.
 *
 * Moving focus does not select. A calendar is usually one of several controls in a form, and
 * selecting on arrow would mean a user tabbing through could not look at a date without
 * choosing it.
 */
@Directive({
	selector: '[corCalendar]',
	exportAs: 'corCalendar',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorCalendar),
			multi: true,
		},
	],
	host: {
		role: 'application',
		'[attr.aria-disabled]': 'disabled() || null',
	},
})
export class CorCalendar implements ControlValueAccessor {
	public readonly value = model<Date | null>(null);

	public readonly min = input<Date | null>(null);
	public readonly max = input<Date | null>(null);
	public readonly weekStartsOn = input<CorWeekday>(1);
	public readonly locale = input<string | undefined>(undefined);

	/** Called per day; return true to make that day unselectable. */
	public readonly dateDisabled = input<((date: Date) => boolean) | null>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<Date | null>();
	public readonly monthChanged = output<Date>();

	/** Recomputed only when the day rolls over, so "today" cannot go stale in a long session. */
	private readonly _today = signal(startOfDay(new Date()));

	/**
	 * The month on screen. Separate from the value, because a user paging through months has
	 * not chosen anything yet, and because the calendar has to show *some* month before a
	 * value exists.
	 */
	private readonly _month = signal<Date | null>(null);
	public readonly month = computed(() => this._month() ?? startOfMonth(this.value() ?? this._today()));

	/**
	 * The day the arrow keys are on. It is also the only day in the tab order, so returning to
	 * the calendar lands where the user left rather than back at the first of the month.
	 */
	private readonly _focused = signal<Date | null>(null);
	public readonly focusedDate = computed(() => {
		const explicit = this._focused();
		if (explicit) return explicit;

		const value = this.value();
		if (value && isSameDay(startOfMonth(value), this.month())) return value;

		// Prefer today when the displayed month contains it, so an untouched calendar opens on
		// the day the user is most likely to want.
		const today = this._today();
		if (today.getFullYear() === this.month().getFullYear() && today.getMonth() === this.month().getMonth()) {
			return today;
		}
		return this.month();
	});

	public readonly weeks = computed<CorCalendarDay[][]>(() =>
		monthGrid(this.month(), this.weekStartsOn(), this._today()),
	);

	public readonly weekdays = computed(() => weekdayNames(this.weekStartsOn(), this.locale()));

	public readonly monthLabel = computed(() =>
		new Intl.DateTimeFormat(this.locale(), { month: 'long', year: 'numeric' }).format(this.month()),
	);

	public isSelected(date: Date): boolean {
		return isSameDay(this.value(), date);
	}

	public isDisabled(date: Date): boolean {
		if (this.disabled()) return true;
		if (!isWithin(date, this.min(), this.max())) return true;
		return this.dateDisabled()?.(date) ?? false;
	}

	public select(date: Date): void {
		if (this.isDisabled(date)) return;

		const day = startOfDay(date);
		this.value.set(day);
		this._focused.set(day);
		this._onChange(day);
		this._onTouched();
		this.changed.emit(day);
	}

	/** Move the focused day, following it into the neighbouring month when it crosses out. */
	public moveFocus(days: number): void {
		this._moveTo(addDays(this.focusedDate(), days));
	}

	public moveFocusMonths(months: number): void {
		this._moveTo(addMonths(this.focusedDate(), months));
	}

	public moveFocusToWeekEdge(edge: 'start' | 'end'): void {
		const start = startOfWeek(this.focusedDate(), this.weekStartsOn());
		this._moveTo(edge === 'start' ? start : addDays(start, 6));
	}

	public moveFocusToMonthEdge(edge: 'start' | 'end'): void {
		const month = this.focusedDate();
		this._moveTo(edge === 'start' ? startOfMonth(month) : endOfMonth(month));
	}

	private _moveTo(date: Date): void {
		if (this.disabled()) return;

		const day = startOfDay(date);
		this._focused.set(day);

		// Paging the view when focus leaves the month is what makes the arrows feel continuous
		// rather than stopping at the edge of the grid.
		if (day.getFullYear() !== this.month().getFullYear() || day.getMonth() !== this.month().getMonth()) {
			this.setMonth(startOfMonth(day));
		}
	}

	public setMonth(month: Date): void {
		const normalised = startOfMonth(month);
		this._month.set(normalised);
		this.monthChanged.emit(normalised);
	}

	public goToMonth(delta: number): void {
		this.setMonth(addMonths(this.month(), delta));
	}

	/** True when every day of the adjacent month is outside min/max, so paging there is pointless. */
	public canGoToMonth(delta: number): boolean {
		if (this.disabled()) return false;

		const target = addMonths(this.month(), delta);
		const min = this.min();
		const max = this.max();
		if (delta < 0 && min && endOfMonth(target).getTime() < startOfDay(min).getTime()) return false;
		if (delta > 0 && max && startOfMonth(target).getTime() > startOfDay(max).getTime()) return false;
		return true;
	}

	private _onChange: (value: Date | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: Date | null): void {
		this.value.set(value ? startOfDay(value) : null);
		this._focused.set(null);
	}

	public registerOnChange(fn: (value: Date | null) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}

	public markTouched(): void {
		this._onTouched();
	}
}
