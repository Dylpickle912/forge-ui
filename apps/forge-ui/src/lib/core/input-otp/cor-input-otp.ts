import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	forwardRef,
	inject,
	input,
	model,
	numberAttribute,
	output,
	signal,
} from '@angular/core';
import { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Headless one-time-code input.
 *
 * It is one real `<input>` behind a row of boxes, not one input per character. That matters
 * more than it looks:
 *
 * - browser and OS autofill of an SMS code fills a single field. Split across six inputs it
 *   either fills only the first or nothing at all, which is the most common way these controls
 *   are broken
 * - paste works without intercepting anything: the value simply lands
 * - a password manager, `autocomplete="one-time-code"` and form submission all behave normally
 *
 * The boxes are presentation drawn from the value. The caret position is tracked so the active
 * box can be highlighted, but the text editing is entirely the browser's.
 */
@Directive({
	selector: 'input[corInputOtp]',
	exportAs: 'corInputOtp',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorInputOtp),
			multi: true,
		},
	],
	host: {
		autocomplete: 'one-time-code',
		autocorrect: 'off',
		autocapitalize: 'off',
		spellcheck: 'false',
		'[attr.inputmode]': 'numeric() ? "numeric" : "text"',
		'[attr.maxlength]': 'length()',
		'[attr.disabled]': 'disabled() || null',
		'[value]': 'value()',
		'(input)': 'onInput($event)',
		'(select)': 'syncCaret()',
		'(keyup)': 'syncCaret()',
		'(click)': 'syncCaret()',
		'(focus)': 'onFocus()',
		'(blur)': 'onBlur()',
	},
})
export class CorInputOtp implements ControlValueAccessor {
	private readonly _el = inject<ElementRef<HTMLInputElement>>(ElementRef);

	public readonly value = model('');
	public readonly length = input<number, NumberInput>(6, { transform: numberAttribute });
	/** Digits only. Anything else typed or pasted is dropped rather than rejected noisily. */
	public readonly numeric = input<boolean, BooleanInput>(true, { transform: booleanAttribute });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	/** Emitted once the last box is filled, which is when a code is worth submitting. */
	public readonly completed = output<string>();
	public readonly changed = output<string>();

	private readonly _focused = signal(false);
	private readonly _caret = signal(0);

	public readonly focused = this._focused.asReadonly();

	/** One entry per box: its character, and whether the caret is sitting on it. */
	public readonly slots = computed(() => {
		const chars = this.value().split('');
		const caret = Math.min(this._caret(), this.length() - 1);

		return Array.from({ length: this.length() }, (_, i) => ({
			char: chars[i] ?? '',
			// The caret sits at the end of the typed run, which is the box about to be filled.
			active: this._focused() && i === caret,
			filled: i < chars.length,
		}));
	});

	private _onChange: (value: string) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	protected onInput(event: Event): void {
		const raw = (event.target as HTMLInputElement).value;
		const cleaned = this._clean(raw);

		// Write the cleaned value back, so a rejected character never appears even briefly.
		if (cleaned !== raw) this._el.nativeElement.value = cleaned;

		this.value.set(cleaned);
		this._onChange(cleaned);
		this.changed.emit(cleaned);
		this.syncCaret();

		if (cleaned.length === this.length()) this.completed.emit(cleaned);
	}

	private _clean(raw: string): string {
		const filtered = this.numeric() ? raw.replace(/\D/g, '') : raw;
		return filtered.slice(0, this.length());
	}

	protected syncCaret(): void {
		// The caret is pinned to the end of the value: a code is filled left to right, and
		// letting it land mid-string would highlight a box the next keystroke will not fill.
		const end = this.value().length;
		this._caret.set(end);
		queueMicrotask(() => this._el.nativeElement.setSelectionRange(end, end));
	}

	protected onFocus(): void {
		this._focused.set(true);
		this.syncCaret();
	}

	protected onBlur(): void {
		this._focused.set(false);
		this._onTouched();
	}

	public focus(): void {
		this._el.nativeElement.focus();
	}

	public writeValue(value: string | null): void {
		this.value.set(this._clean(value ?? ''));
	}

	public registerOnChange(fn: (value: string) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
