import type { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, effect, ElementRef, forwardRef, inject, input } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { injectElementSize, stringifyAsLabel } from '@forge-ui/ore/core';
import { ChangeFn, TouchFn } from '@forge-ui/ore/forms';
import { OreOverlay } from '@forge-ui/ore/overlay';
import { injectOreSelectBase } from './ore-select.token';

export const ORE_SELECT_SEARCH_TRIGGER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => OreSelectSearchTrigger),
	multi: true,
};

/**
 * A search-input trigger for `oreSelect`. An alternative to `oreSelectTrigger`: instead of a button
 * that displays the selected value, this is a text input that opens the panel and drives the select's
 * `search` model as the user types. Filtering of the projected items is left to the developer.
 *
 * It is a `ControlValueAccessor` over the **search string**, so the query itself can be bound with
 * `[(ngModel)]` / a reactive `formControl` — independent of the select's own value binding.
 */
@Directive({
	selector: 'input[oreSelectSearchTrigger]',
	exportAs: 'oreSelectSearchTrigger',
	providers: [ORE_SELECT_SEARCH_TRIGGER_VALUE_ACCESSOR],
	host: {
		'[id]': 'id()',
		type: 'text',
		role: 'combobox',
		autocomplete: 'off',
		autocorrect: 'off',
		autocapitalize: 'none',
		spellcheck: 'false',
		'aria-autocomplete': 'list',
		'aria-haspopup': 'listbox',
		'[attr.aria-expanded]': '_isExpanded()',
		'[attr.aria-invalid]': '_invalid() ? "true" : null',
		'[attr.data-matches-forge-invalid]': '_forgeInvalid() ? "true" : null',
		'[attr.data-touched]': '_touched() ? "true" : null',
		'[attr.data-dirty]': '_dirty() ? "true" : null',
		'[attr.disabled]': '_disabled() ? "" : null',
		'(input)': 'onInput($event)',
		'(keydown)': 'onKeyDown($event)',
		'(blur)': '_onTouched?.()',
	},
})
export class OreSelectSearchTrigger implements ControlValueAccessor {
	private static _id = 0;

	private readonly _host = inject(ElementRef);
	private readonly _oreOverlay = inject(OreOverlay, { optional: true });
	private readonly _select = injectOreSelectBase();
	private readonly _elementSize = injectElementSize();

	public readonly id = input<string>(`ore-select-search-trigger-${++OreSelectSearchTrigger._id}`);

	/** Whether to force the trigger into an invalid state. */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	protected readonly _isExpanded = this._select.isExpanded;
	protected readonly _disabled = this._select.disabledState;

	protected readonly _invalid = computed(() => this._select.controlState?.()?.invalid);
	protected readonly _touched = computed(() => this._select.controlState?.()?.touched);
	protected readonly _dirty = computed(() => this._select.controlState?.()?.dirty);
	protected readonly _forgeInvalid = computed(
		() => this.forceInvalid() || this._select.controlState?.()?.forgeInvalid,
	);

	protected _onChange?: ChangeFn<string>;
	protected _onTouched?: TouchFn;

	constructor() {
		this._select.registerSearchTrigger(this);
		this._oreOverlay?.setOrigin(this._host.nativeElement);

		// Anchor the panel to the input and keep its width in sync.
		effect(() => {
			const size = this._elementSize();
			if (!size) return;
			this._select.updateTriggerWidth(size.width);
			this._oreOverlay?.updatePosition();
		});

		// When an item is selected, reflect its label into the input.
		effect(() => {
			const value = this._select.value();
			if (value === null || value === undefined) return;
			const label = stringifyAsLabel(value, this._select.itemToString());
			if (this._host.nativeElement.value !== label) {
				this._host.nativeElement.value = label ?? '';
			}
		});

		// Keep the input in sync with programmatic search changes.
		effect(() => {
			const search = this._select.search();
			if (this._host.nativeElement.value !== search) {
				this._host.nativeElement.value = search;
			}
		});
	}

	protected onInput(event: Event): void {
		const value = (event.target as HTMLInputElement).value;
		this._select.updateSearch(value);
		this._onChange?.(value);
	}

	protected onKeyDown(event: KeyboardEvent): void {
		const isExpanded = this._isExpanded();

		if (isExpanded && (event.key === 'Enter' || event.key === 'Tab')) {
			if (event.key === 'Enter') event.preventDefault();
			this._select.selectActiveItem();
			return;
		}

		if (!isExpanded && (event.key === 'Enter' || event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
			if (event.key === 'Enter') event.preventDefault();
			this._select.open();
		}

		this._select.keyManager.onKeydown(event);
	}

	/** CONTROL VALUE ACCESSOR — binds the search string. */
	public writeValue(value: string | null | undefined): void {
		const search = value ?? '';
		this._host.nativeElement.value = search;
		this._select.search.set(search);
	}

	public registerOnChange(fn: ChangeFn<string>): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: TouchFn): void {
		this._onTouched = fn;
	}
}
