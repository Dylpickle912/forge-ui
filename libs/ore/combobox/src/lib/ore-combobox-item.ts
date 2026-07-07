import { Highlightable } from '@angular/cdk/a11y';
import type { BooleanInput } from '@angular/cdk/coercion';
import { isPlatformBrowser } from '@angular/common';
import { booleanAttribute, computed, Directive, ElementRef, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { stringifyAsLabel } from '@forge-ui/ore/core';
import { provideOreComboboxItem } from './ore-combobox-item.token';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: '[oreComboboxItem]',
	providers: [provideOreComboboxItem(OreComboboxItem)],
	host: {
		role: 'option',
		'[id]': 'id()',
		'[attr.data-highlighted]': '_highlighted() ? "" : null',
		'[attr.data-value]': 'value()',
		'[attr.data-hidden]': "!visible() ? '' : null",
		'[attr.aria-selected]': 'active()',
		'[attr.aria-disabled]': '_disabled()',
		'[attr.data-disabled]': '_disabled() ? "" : null',
		'(click)': 'select()',
		'(mouseenter)': 'activate()',
	},
})
export class OreComboboxItem<T> implements Highlightable {
	private static _id = 0;

	private readonly _platform = inject(PLATFORM_ID);

	private readonly _elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

	/** Access the combobox component */
	private readonly _combobox = injectOreComboboxBase<T>();

	/** A unique id for the item */
	public readonly id = input<string>(`ore-combobox-item-${++OreComboboxItem._id}`);

	/** The value this item represents. */
	public readonly value = input.required<T>();

	// eslint-disable-next-line @typescript-eslint/naming-convention
	public readonly _disabled = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});

	/** Expose disabled as a value - used by the Highlightable interface */
	public get disabled() {
		return this._disabled();
	}

	/** Whether the item is selected. */
	public readonly active = computed(() => this._combobox.isSelected(this.value()));

	protected readonly _highlighted = signal(false);

	/** @internal Determine if this item is visible based on the current search query */
	public readonly visible = computed(() => {
		return this._combobox.filter()(
			this.value(),
			this._combobox.search(),
			this._combobox.collator(),
			this._combobox.itemToString(),
		);
	});

	public setActiveStyles(): void {
		this._highlighted.set(true);

		// ensure the item is in view
		if (isPlatformBrowser(this._platform)) {
			this._elementRef.nativeElement.scrollIntoView({ block: 'nearest' });
		}
	}

	public setInactiveStyles(): void {
		this._highlighted.set(false);
	}

	public getLabel(): string {
		return stringifyAsLabel(this.value(), this._combobox.itemToString());
	}

	protected select(): void {
		if (this._disabled()) {
			return;
		}

		this._combobox.keyManager.setActiveItem(this);
		this._combobox.select(this.value());
	}

	protected activate(): void {
		if (this._disabled()) {
			return;
		}

		this._combobox.keyManager.setActiveItem(this);
	}
}
