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

/**
 * Headless switch.
 *
 * `role="switch"` rather than `role="checkbox"`: both are on/off, but a switch is announced as
 * "on"/"off" and carries the promise that it takes effect immediately, where a checkbox is a
 * value you are still free to save or abandon. Picking the right one is the whole decision.
 *
 * Being a custom element and not a native input, it has to supply what a native control would:
 * `tabindex`, Space to toggle with the page-scroll default suppressed, and click forwarding
 * from a `label[for]`, which only works on labelable elements. Enter is left alone so it still
 * submits the surrounding form.
 */
@Directive({
	selector: '[brnSwitch]',
	exportAs: 'brnSwitch',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnSwitch),
			multi: true,
		},
	],
	host: {
		role: 'switch',
		'[attr.tabindex]': 'disabled() ? -1 : 0',
		'[attr.aria-checked]': 'checked()',
		'[attr.aria-required]': 'required() || null',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-state]': 'checked() ? "checked" : "unchecked"',
		'[attr.data-disabled]': 'disabled() || null',
		'(click)': 'toggle()',
		'(keydown.space)': 'onSpace($event)',
		'(blur)': 'onTouched()',
	},
})
export class BrnSwitch implements ControlValueAccessor {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _document = inject(DOCUMENT);

	public readonly checked = model(false);
	public readonly required = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<boolean>();

	private _onChange: (value: boolean) => void = () => undefined;
	protected onTouched: () => void = () => undefined;

	constructor() {
		effect((onCleanup) => {
			const id = this._el.nativeElement.getAttribute('id');
			if (!id) return;

			const label = this._document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(id)}"]`);
			if (!label) return;

			const forward = (event: MouseEvent) => {
				if (event.target instanceof Node && this._el.nativeElement.contains(event.target)) return;
				this._el.nativeElement.focus();
				this.toggle();
			};

			label.addEventListener('click', forward);
			onCleanup(() => label.removeEventListener('click', forward));
		});
	}

	public toggle(): void {
		if (this.disabled()) return;

		const next = !this.checked();
		this.checked.set(next);
		this._onChange(next);
		this.changed.emit(next);
	}

	protected onSpace(event: Event): void {
		event.preventDefault();
		this.toggle();
	}

	public writeValue(value: boolean): void {
		this.checked.set(!!value);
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
