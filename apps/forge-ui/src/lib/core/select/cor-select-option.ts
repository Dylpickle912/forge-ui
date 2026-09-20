import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	OnDestroy,
	OnInit,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { CorSelect } from './cor-select';

/**
 * One option in a {@link CorSelect}. Apply it to a `<button>`, so Space and Enter choose it
 * without anything being re-implemented.
 */
@Directive({
	selector: 'button[corSelectOption]',
	exportAs: 'corSelectOption',
	host: {
		type: 'button',
		role: 'option',
		// Options are reached with the arrow keys, never Tab.
		tabindex: '-1',
		'[attr.aria-selected]': 'selected()',
		'[attr.data-state]': 'selected() ? "checked" : "unchecked"',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.disabled]': 'disabled() || null',
		'(click)': 'choose()',
		'(mouseenter)': 'focus()',
	},
})
export class CorSelectOption implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLButtonElement>>(ElementRef);
	private readonly _select = inject(CorSelect, { optional: true });

	public get element(): HTMLButtonElement {
		return this._el.nativeElement;
	}

	/** The option's visible text: the trigger's label and the typeahead both read it. */
	public get text(): string {
		return this._el.nativeElement.textContent?.trim() ?? '';
	}

	public readonly value = input<unknown>(null, { alias: 'corSelectOption' });
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly selected = computed(() => this._select?.isSelected(this.value()) ?? false);

	public ngOnInit(): void {
		this._select?.register(this);

		// If this option is the current value, it owns the trigger's label. Registration is the
		// first moment the text is readable, so the label cannot be resolved any earlier.
		if (this.selected()) this._select?.selectedLabel.set(this.text);
	}

	public ngOnDestroy(): void {
		this._select?.unregister(this);
	}

	public focus(): void {
		if (this.disabled()) return;
		this._el.nativeElement.focus();
	}

	public choose(): void {
		if (this.disabled()) return;
		this._select?.select(this.value(), this.text);
	}
}
