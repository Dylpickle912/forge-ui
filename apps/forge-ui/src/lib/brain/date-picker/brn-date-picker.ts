import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { startOfDay } from '../calendar/brn-calendar-date';
import { BrnDateGranularity, BrnHourCycle } from '../date-field/brn-date-field-parts';

/**
 * Headless date picker: the value and the form plumbing for a calendar behind a trigger.
 *
 * Deliberately not a subclass of the popover, unlike Menu and Select. Those *are* overlays with
 * extra semantics; a date picker is a form control that happens to use one. Keeping it a plain
 * directive means the shell can compose a popover, a trigger and a calendar without this layer
 * having an opinion about the overlay at all.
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
	public readonly value = model<Date | null>(null);

	public readonly min = input<Date | null>(null);
	public readonly max = input<Date | null>(null);
	public readonly weekStartsOn = input<0 | 1 | 2 | 3 | 4 | 5 | 6>(1);
	/** How far down the typed field goes: to the day, the minute or the second. */
	public readonly granularity = input<BrnDateGranularity>('day');
	/** 12 or 24 for the typed field's clock. Undefined follows the locale. */
	public readonly hourCycle = input<BrnHourCycle | undefined>(undefined);
	public readonly locale = input<string | undefined>(undefined);
	public readonly dateDisabled = input<((date: Date) => boolean) | null>(null);

	/**
	 * Intl options for the formatted label. The field itself renders segments, so this is for
	 * anywhere the value is shown as one piece of text.
	 */
	public readonly displayFormat = input<Intl.DateTimeFormatOptions>({
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	});

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<Date | null>();

	/**
	 * The trigger's text, formatted from the value itself rather than from the calendar.
	 *
	 * The calendar only exists while the overlay is open, so reading the label from it would
	 * leave the trigger blank until the picker had been opened once — the same trap Select hit.
	 */
	public readonly label = computed(() => {
		const value = this.value();
		if (!value) return null;
		return new Intl.DateTimeFormat(this.locale(), this.displayFormat()).format(value);
	});

	/**
	 * Take a day from the calendar, keeping the time already in the value.
	 *
	 * The calendar only knows about days. Dropping the time it does not know about is how a
	 * picker set to 4:35pm quietly becomes midnight the moment someone changes the day.
	 */
	public select(date: Date | null): void {
		if (this.disabled()) return;

		if (!date) return this.setValue(null);

		if (this.granularity() === 'day') return this.setValue(startOfDay(date));

		const current = this.value();
		const merged = new Date(date);
		merged.setHours(
			current?.getHours() ?? 0,
			current?.getMinutes() ?? 0,
			current?.getSeconds() ?? 0,
			0,
		);

		this.setValue(merged);
	}

	/** Take a whole instant, as typed into the field — no rounding to the day. */
	public setValue(date: Date | null): void {
		if (this.disabled()) return;

		this.value.set(date);
		this._onChange(date);
		this._onTouched();
		this.changed.emit(date);
	}

	private _onChange: (value: Date | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: Date | null): void {
		// Only a date-only picker rounds to the day; one with time segments has to keep them.
		if (!value) return this.value.set(null);
		this.value.set(this.granularity() === 'day' ? startOfDay(value) : new Date(value));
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
}
