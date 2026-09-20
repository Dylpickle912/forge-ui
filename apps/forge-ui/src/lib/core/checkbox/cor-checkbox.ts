import { DOCUMENT } from '@angular/common';
import {
	booleanAttribute,
	computed,
	Directive,
	effect,
	ElementRef,
	forwardRef,
	inject,
	input,
	model,
	output,
	signal,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** A checkbox is on, off, or deliberately neither — the parent of a partly-checked set. */
export type CorCheckboxState = boolean | 'indeterminate';

/**
 * Headless checkbox.
 *
 * Not a native `<input type="checkbox">`: the native control cannot have styled content inside
 * it consistently across browsers, and `indeterminate` is a DOM property with no matching
 * attribute, so it cannot be set declaratively.
 *
 * The cost of that is everything a native control would have given us, which this has to put
 * back by hand:
 *
 * - `tabindex`, since a custom element is not focusable on its own
 * - Space to toggle, with the default suppressed so the page does not scroll. Enter is left
 *   alone on purpose: inside a form Enter submits, and stealing it would break that
 * - `<label for>`, which only forwards clicks to *labelable* elements — a custom element is not
 *   one — so the matching label is wired up explicitly
 */
@Directive({
	selector: '[corCheckbox]',
	exportAs: 'corCheckbox',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorCheckbox),
			multi: true,
		},
	],
	host: {
		role: 'checkbox',
		'[attr.tabindex]': 'disabled() ? -1 : 0',
		'[attr.aria-checked]': 'ariaChecked()',
		'[attr.aria-required]': 'required() || null',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-state]': 'state()',
		'[attr.data-disabled]': 'disabled() || null',
		'(click)': 'toggle()',
		'(keydown.space)': 'onSpace($event)',
		'(blur)': 'onTouched()',
	},
})
export class CorCheckbox implements ControlValueAccessor {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _document = inject(DOCUMENT);

	public readonly checked = model<CorCheckboxState>(false);
	public readonly required = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Bound as `disabled`; the field is named apart from the merged signal below. */
	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	/** A reactive form disables a control through the CVA, not the input, so both feed in. */
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<CorCheckboxState>();

	/** `mixed` is the ARIA spelling of indeterminate. */
	protected readonly ariaChecked = computed(() =>
		this.checked() === 'indeterminate' ? 'mixed' : String(this.checked()),
	);

	/** Styling hook: `checked` | `unchecked` | `indeterminate`. */
	public readonly state = computed<'checked' | 'unchecked' | 'indeterminate'>(() => {
		const checked = this.checked();
		if (checked === 'indeterminate') return 'indeterminate';
		return checked ? 'checked' : 'unchecked';
	});

	private _onChange: (value: CorCheckboxState) => void = () => undefined;
	protected onTouched: () => void = () => undefined;

	constructor() {
		// `<label for>` only forwards clicks to labelable elements, which a custom element is
		// not, so the label that names this control is wired up by hand. Re-runs if the id
		// changes, and only ever binds one listener at a time.
		effect((onCleanup) => {
			const id = this._el.nativeElement.getAttribute('id');
			if (!id) return;

			const label = this._document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(id)}"]`);
			if (!label) return;

			const forward = (event: MouseEvent) => {
				// Ignore the synthetic click the browser already sends when the label wraps us.
				if (event.target instanceof Node && this._el.nativeElement.contains(event.target)) return;
				this._el.nativeElement.focus();
				this.toggle();
			};

			label.addEventListener('click', forward);
			onCleanup(() => label.removeEventListener('click', forward));
		});
	}

	protected onSpace(event: Event): void {
		// Without this the page scrolls, which is what Space does on a non-control.
		event.preventDefault();
		this.toggle();
	}

	/** Indeterminate is a starting state, never a destination: toggling out of it lands on checked. */
	public toggle(): void {
		if (this.disabled()) return;

		const next = this.checked() === true ? false : true;
		this.checked.set(next);
		this._onChange(next);
		this.changed.emit(next);
	}

	public writeValue(value: CorCheckboxState): void {
		this.checked.set(value ?? false);
	}

	public registerOnChange(fn: (value: CorCheckboxState) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this.onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
