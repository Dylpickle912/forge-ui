import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Headless toggle: a button that stays pressed.
 *
 * Applied to a real `<button>`, unlike Checkbox and Switch — a toggle *is* a button, so there
 * is nothing to put back. Focus, Space, Enter and the disabled attribute all come from the
 * element, and this only adds the pressed state on top.
 *
 * `aria-pressed` rather than `aria-checked`: this is a button whose effect is currently
 * applied, not a value being chosen. Bold in a text editor is a toggle; "send me email" is a
 * checkbox.
 */
@Directive({
	selector: 'button[brnToggle]',
	exportAs: 'brnToggle',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnToggle),
			multi: true,
		},
	],
	host: {
		type: 'button',
		'[attr.aria-pressed]': 'pressed()',
		'[attr.data-state]': 'pressed() ? "on" : "off"',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.disabled]': 'disabled() || null',
		'(click)': 'toggle()',
		'(blur)': 'onTouched()',
	},
})
export class BrnToggle implements ControlValueAccessor {
	public readonly pressed = model(false);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<boolean>();

	private _onChange: (value: boolean) => void = () => undefined;
	protected onTouched: () => void = () => undefined;

	public toggle(): void {
		if (this.disabled()) return;
		this.setPressed(!this.pressed());
	}

	/** Used by Toggle Group, which decides the next state for the whole set. */
	public setPressed(next: boolean): void {
		if (this.disabled() || next === this.pressed()) return;

		this.pressed.set(next);
		this._onChange(next);
		this.changed.emit(next);
	}

	public writeValue(value: boolean): void {
		this.pressed.set(!!value);
	}

	public registerOnChange(fn: (value: boolean) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this.onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
