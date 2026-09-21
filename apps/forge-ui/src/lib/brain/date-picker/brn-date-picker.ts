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
	type BrnDateGranularity,
	type BrnDayNumber,
	type BrnHourCycle,
} from '../calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../calendar-system/brn-gregorian-calendar';
import { type BrnDateValue, dayOf, secondsOf } from '../date-field/brn-date-field-parts';

/**
 * Headless date picker: the value and the form plumbing for a typed field and a calendar that
 * edit one date between them.
 *
 * Deliberately not a subclass of the popover, unlike Menu and Select. Those *are* overlays
 * with extra semantics; a date picker is a form control that happens to use one. Keeping it a
 * plain directive means the shell can compose a field, a popover and a calendar without this
 * layer having an opinion about the overlay at all.
 */
@Directive({
	selector: '[brnDatePicker]',
	exportAs: 'brnDatePicker',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnDatePicker),
			multi: true,
		},
	],
})
export class BrnDatePicker implements ControlValueAccessor {
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	public readonly value = model<BrnDateValue | null>(null);

	public readonly min = input<BrnDateValue | null>(null);
	public readonly max = input<BrnDateValue | null>(null);
	public readonly weekStartsOn = input<number>(1);
	public readonly locale = input<string | undefined>(undefined);
	public readonly dateDisabled = input<((day: BrnDayNumber) => boolean) | null>(null);

	/** The calendar both halves are read in. See BrnCalendar's calendarSystem. */
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);

	/** How far down the typed field goes: to the day, the minute or the second. */
	public readonly granularity = input<BrnDateGranularity>('day');
	/** 12 or 24 for the typed field's clock. Undefined follows the locale. */
	public readonly hourCycle = input<BrnHourCycle | undefined>(undefined);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<BrnDateValue | null>();

	public readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	/** The day the calendar should show and mark, whatever shape the value is in. */
	public readonly day = computed(() => {
		const value = this.value();
		return value === null ? null : dayOf(value);
	});

	/**
	 * The value as one piece of text, for anywhere it is shown rather than typed.
	 *
	 * Formatted by the calendar system, since it is the only thing that knows what to call a
	 * day that belongs to no month.
	 */
	public readonly label = computed(() => {
		const day = this.day();
		return day === null ? null : this.system().formatDate(day);
	});

	/**
	 * Take a day from the calendar, keeping the time already in the value.
	 *
	 * The calendar only knows about days. Dropping the time it does not know about is how a
	 * picker set to 4:35pm quietly becomes midnight the moment someone changes the day.
	 */
	public select(day: BrnDayNumber | null): void {
		if (this.disabled()) return;

		if (day === null) return this.setValue(null);
		if (this.granularity() === 'day') return this.setValue(day);

		const current = this.value();
		this.setValue({ day, time: current === null ? 0 : secondsOf(current) });
	}

	/** Take a whole value, as typed into the field — day and time together. */
	public setValue(value: BrnDateValue | null): void {
		if (this.disabled()) return;

		this.value.set(value);
		this._onChange(value);
		this._onTouched();
		this.changed.emit(value);
	}

	private _onChange: (value: BrnDateValue | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: BrnDateValue | null): void {
		this.value.set(value);
	}

	public registerOnChange(fn: (value: BrnDateValue | null) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
