import { booleanAttribute, computed, Directive, forwardRef, input, model, output, signal } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
// Type-only: the items register themselves, so there is no runtime cycle here.
import type { BrnToggleGroupItem } from './brn-toggle-group-item';

/** `single` behaves like a radio group of buttons; `multiple` like a set of checkboxes. */
export type BrnToggleGroupType = 'single' | 'multiple';

/**
 * Headless toggle group: a set of toggles sharing one value.
 *
 * `role="group"` rather than `radiogroup`, even in single mode. The items keep `aria-pressed`,
 * which is what a toggle button is; swapping them to `aria-checked` radios would promise a
 * form control that this is not.
 *
 * It is a toolbar for keyboard purposes: one tab stop for the whole set, arrows to move
 * between items. Unlike a radio group, moving focus does **not** select — a toggle group can
 * be multi-select, and selecting on arrow would make that impossible to drive from a keyboard.
 */
@Directive({
	selector: '[brnToggleGroup]',
	exportAs: 'brnToggleGroup',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnToggleGroup),
			multi: true,
		},
	],
	host: {
		role: 'group',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-disabled]': 'disabled() || null',
		'(keydown.arrowright)': 'move($event, 1)',
		'(keydown.arrowdown)': 'move($event, 1)',
		'(keydown.arrowleft)': 'move($event, -1)',
		'(keydown.arrowup)': 'move($event, -1)',
		'(keydown.home)': 'moveTo($event, 0)',
		'(keydown.end)': 'moveTo($event, -1)',
		'(focusout)': 'onTouched()',
	},
})
export class BrnToggleGroup implements ControlValueAccessor {
	private readonly _items = signal<readonly BrnToggleGroupItem[]>([]);

	public readonly type = input<BrnToggleGroupType>('single');
	/** A single value in `single` mode, an array in `multiple`. */
	public readonly value = model<unknown>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<unknown>();

	private readonly _enabled = computed(() => this._items().filter((item) => !item.disabled()));

	/** The single item Tab reaches: the first pressed one, else the first enabled one. */
	public readonly focusableValue = computed(() => {
		const pressed = this._enabled().find((item) => this.isPressed(item.value()));
		return (pressed ?? this._enabled()[0])?.value() ?? null;
	});

	private _onChange: (value: unknown) => void = () => undefined;
	protected onTouched: () => void = () => undefined;

	public register(item: BrnToggleGroupItem): void {
		this._items.update((current) => this._inDocumentOrder([...current, item]));
	}

	public unregister(item: BrnToggleGroupItem): void {
		this._items.update((current) => current.filter((entry) => entry !== item));
	}

	private _inDocumentOrder(items: readonly BrnToggleGroupItem[]): BrnToggleGroupItem[] {
		return [...items].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	public isPressed(value: unknown): boolean {
		const current = this.value();
		return this.type() === 'multiple'
			? Array.isArray(current) && current.some((entry) => Object.is(entry, value))
			: Object.is(current, value);
	}

	/**
	 * In `single` mode pressing the pressed item clears the selection. That is deliberate: a
	 * toggle group is a set of buttons, and a button you can press but never un-press would be
	 * a radio — which is a different control with different semantics.
	 */
	public toggle(value: unknown): void {
		if (this.disabled()) return;

		let next: unknown;
		if (this.type() === 'multiple') {
			const current = Array.isArray(this.value()) ? (this.value() as unknown[]) : [];
			next = this.isPressed(value) ? current.filter((entry) => !Object.is(entry, value)) : [...current, value];
		} else {
			next = this.isPressed(value) ? null : value;
		}

		this.value.set(next);
		this._onChange(next);
		this.changed.emit(next);
	}

	protected move(event: Event, delta: number): void {
		const items = this._enabled();
		if (this.disabled() || items.length === 0) return;
		event.preventDefault();

		const current = items.findIndex((item) => item.element === document.activeElement);
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		items[(from + delta + items.length) % items.length].focus();
	}

	protected moveTo(event: Event, index: number): void {
		const items = this._enabled();
		if (this.disabled() || items.length === 0) return;
		event.preventDefault();

		(index === -1 ? items[items.length - 1] : items[index]).focus();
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
