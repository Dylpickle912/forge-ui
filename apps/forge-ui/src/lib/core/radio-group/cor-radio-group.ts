import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
// Type-only: the radios register themselves, so this import erases and there is no runtime
// cycle between the group and its options.
import type { CorRadio } from './cor-radio';

/**
 * Headless radio group: owns the selected value and the keyboard contract for the radios
 * inside it.
 *
 * A radio group is one tab stop, not one per option — Tab moves past the whole group and the
 * arrow keys move within it. That is what `tabindex` roving means here: exactly one radio is
 * reachable by Tab at a time, and it is the selected one, or the first enabled one when
 * nothing is selected yet.
 *
 * Arrow keys both move focus and select, which is how native radios behave; it wraps at both
 * ends. Disabled options are skipped rather than focused-and-ignored.
 */
@Directive({
	selector: '[corRadioGroup]',
	exportAs: 'corRadioGroup',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorRadioGroup),
			multi: true,
		},
	],
	host: {
		role: 'radiogroup',
		'[attr.aria-required]': 'required() || null',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-disabled]': 'disabled() || null',
		'(keydown.arrowdown)': 'move($event, 1)',
		'(keydown.arrowright)': 'move($event, 1)',
		'(keydown.arrowup)': 'move($event, -1)',
		'(keydown.arrowleft)': 'move($event, -1)',
		'(keydown.home)': 'moveTo($event, 0)',
		'(keydown.end)': 'moveTo($event, -1)',
		'(focusout)': 'onTouched()',
	},
})
export class CorRadioGroup implements ControlValueAccessor {
	/** Registered by the options themselves, in DOM order, so arrow keys follow what is seen. */
	private readonly _radios = signal<readonly CorRadio[]>([]);

	public readonly value = model<unknown>(null);
	public readonly required = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<unknown>();

	/** The radios a keyboard user can actually land on. */
	private readonly _enabled = computed(() => this._radios().filter((radio) => !radio.disabled()));

	/**
	 * The single radio Tab reaches: the selected one, or the first enabled one when nothing is
	 * selected, so an untouched group is still reachable.
	 */
	public readonly focusableValue = computed(() => {
		const selected = this._enabled().find((radio) => radio.value() === this.value());
		return (selected ?? this._enabled()[0])?.value() ?? null;
	});

	private _onChange: (value: unknown) => void = () => undefined;
	protected onTouched: () => void = () => undefined;

	/**
	 * Options register on init. They are sorted into document order afterwards, because the
	 * registration order of projected content is not guaranteed to match what the user sees,
	 * and arrow keys have to follow the visual order.
	 */
	public register(radio: CorRadio): void {
		this._radios.update((current) => this._inDocumentOrder([...current, radio]));
	}

	public unregister(radio: CorRadio): void {
		this._radios.update((current) => current.filter((item) => item !== radio));
	}

	private _inDocumentOrder(radios: readonly CorRadio[]): CorRadio[] {
		return [...radios].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	public select(value: unknown): void {
		if (this.disabled() || Object.is(value, this.value())) return;

		this.value.set(value);
		this._onChange(value);
		this.changed.emit(value);
	}

	protected move(event: Event, delta: number): void {
		if (this.disabled()) return;

		const radios = this._enabled();
		if (radios.length === 0) return;
		event.preventDefault();

		const current = radios.findIndex((radio) => radio.value() === this.value());
		// Nothing selected yet: the first arrow press should land on an end, not on index 1.
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		const next = radios[(from + delta + radios.length) % radios.length];

		this.select(next.value());
		next.focus();
	}

	protected moveTo(event: Event, index: number): void {
		if (this.disabled()) return;

		const radios = this._enabled();
		if (radios.length === 0) return;
		event.preventDefault();

		const target = index === -1 ? radios[radios.length - 1] : radios[index];
		this.select(target.value());
		target.focus();
	}

	public writeValue(value: unknown): void {
		this.value.set(value);
	}

	public registerOnChange(fn: (value: unknown) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this.onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
