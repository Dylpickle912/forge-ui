import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { startOfDay } from '../calendar/cor-calendar-date';

/**
 * Headless date picker: the value and the form plumbing for a calendar behind a trigger.
 *
 * Deliberately not a subclass of the popover, unlike Menu and Select. Those *are* overlays with
 * extra semantics; a date picker is a form control that happens to use one. Keeping it a plain
 * directive means the shell can compose a popover, a trigger and a calendar without this layer
 * having an opinion about the overlay at all.
 */
@Directive({
	selector: '[corDatePicker]',
	exportAs: 'corDatePicker',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorDatePicker),
			multi: true,
		},
	],
})
export class CorDatePicker implements ControlValueAccessor {
	public readonly value = model<Date | null>(null);

	public readonly min = input<Date | null>(null);
	public readonly max = input<Date | null>(null);
	public readonly weekStartsOn = input<0 | 1 | 2 | 3 | 4 | 5 | 6>(1);
	public readonly locale = input<string | undefined>(undefined);
	public readonly dateDisabled = input<((date: Date) => boolean) | null>(null);

	/** Intl options for the trigger's text. The default reads as a date, not a timestamp. */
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

	public select(date: Date | null): void {
		if (this.disabled()) return;

		const day = date ? startOfDay(date) : null;
		this.value.set(day);
		this._onChange(day);
		this._onTouched();
		this.changed.emit(day);
	}

	private _onChange: (value: Date | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: Date | null): void {
		this.value.set(value ? startOfDay(value) : null);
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
