import { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import type { BooleanInput } from '@angular/cdk/coercion';
import {
	afterNextRender,
	booleanAttribute,
	computed,
	contentChildren,
	Directive,
	effect,
	forwardRef,
	inject,
	Injector,
	input,
	linkedSignal,
	model,
	signal,
	untracked,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OreFieldControl, provideOreLabelable } from '@forge-ui/ore/field';
import type { ChangeFn, TouchFn } from '@forge-ui/ore/forms';
import { OrePopover } from '@forge-ui/ore/popover';
import { OreSelectItem } from './ore-select-item';
import { OreSelectItemToken } from './ore-select-item.token';
import type { OreSelectSearchTrigger } from './ore-select-search-trigger';
import { OreSelectTrigger } from './ore-select-trigger';
import {
	OreSelectBase,
	injectOreSelectConfig,
	provideOreSelectBase,
	SelectItemEqualToValue,
	SelectItemToString,
} from './ore-select.token';

export const BRN_SELECT_MULTIPLE_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => OreSelectMultiple),
	multi: true,
};

@Directive({
	selector: '[oreSelectMultiple]',
	providers: [
		provideOreSelectBase(OreSelectMultiple),
		BRN_SELECT_MULTIPLE_VALUE_ACCESSOR,
		provideOreLabelable(OreSelectMultiple),
	],
	hostDirectives: [OreFieldControl],
})
export class OreSelectMultiple<T> implements OreSelectBase<T>, ControlValueAccessor {
	private readonly _injector = inject(Injector);
	private readonly _fieldControl = inject(OreFieldControl, { optional: true });

	private readonly _config = injectOreSelectConfig<T>();

	public readonly controlState = this._fieldControl?.controlState;

	/** Access the popover if present */
	private readonly _orePopover = inject(OrePopover, { optional: true });

	/** Whether the combobox is disabled */
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	protected readonly _disabled = linkedSignal(this.disabled);

	/** @internal The disabled state as a readonly signal */
	public readonly disabledState = this._disabled.asReadonly();

	/** The selected value of the select. */
	public readonly value = model<T[] | undefined | null>(null);

	/** The current free-text search query, populated by an optional search trigger. */
	public readonly search = model<string>('');

	public readonly hasValue = computed(() => {
		const value = this.value();
		if (value === null || value === undefined) return false;
		return value.length > 0;
	});

	/** A function to compare an item with the selected value. */
	public readonly isItemEqualToValue = input<SelectItemEqualToValue<T>>(this._config.isItemEqualToValue);

	/** A function to convert an item to a string for display. */
	public readonly itemToString = input<SelectItemToString<T> | undefined>(this._config.itemToString);

	private readonly _triggerWidth = signal<number | null>(null);

	/** @internal The width of the trigger wrapper */
	public readonly triggerWidth = this._triggerWidth.asReadonly();

	/** @internal Access all the items within the select */
	public readonly items = contentChildren<OreSelectItem<T>>(OreSelectItemToken, {
		descendants: true,
	});

	/** @internal The key manager for managing active descendant */
	public readonly keyManager = new ActiveDescendantKeyManager(this.items, this._injector);

	/** @internal Whether the select is expanded */
	public readonly isExpanded = computed(() => this._orePopover?.stateComputed() === 'open');

	private readonly _selectTrigger = signal<OreSelectTrigger | undefined>(undefined);
	private readonly _searchTrigger = signal<OreSelectSearchTrigger | undefined>(undefined);

	public readonly labelableId = computed(() => this._selectTrigger()?.id() ?? this._searchTrigger()?.id());

	protected _onChange?: ChangeFn<T[] | undefined | null>;
	protected _onTouched?: TouchFn;

	constructor() {
		this.keyManager
			.withVerticalOrientation()
			.withHomeAndEnd()
			.withTypeAhead()
			.withWrap()
			.skipPredicate((item) => item.disabled);

		this._orePopover?.closed.subscribe(() => {
			this._onTouched?.();
			this.keyManager.setActiveItem(-1);
		});

		afterNextRender(() => {
			effect(
				() => {
					if (!this.isExpanded()) return;

					const items = this.items();
					const values = this.value();
					const lastValue = values ? values[values.length - 1] : null;

					untracked(() => {
						const index =
							lastValue !== null && lastValue !== undefined
								? items.findIndex((item) => this.isItemEqualToValue()(item.value(), lastValue))
								: -1;

						if (index !== -1) {
							this.keyManager.setActiveItem(index);
						} else if (items.length > 0) {
							this.keyManager.setFirstItemActive();
						} else {
							this.keyManager.setActiveItem(-1);
						}
					});
				},
				{ injector: this._injector },
			);
		});
	}

	public registerSelectTrigger(input: OreSelectTrigger): void {
		return this._selectTrigger.set(input);
	}

	public registerSearchTrigger(input: OreSelectSearchTrigger): void {
		return this._searchTrigger.set(input);
	}

	/** Update the search query and open the panel. Filtering of items is left to the developer. */
	public updateSearch(value: string): void {
		this.search.set(value);
		this.open();
	}

	public updateTriggerWidth(width: number | null): void {
		this._triggerWidth.set(width);
	}

	public isSelected(itemValue: T): boolean {
		return this.value()?.some((v) => this.isItemEqualToValue()(itemValue, v)) ?? false;
	}

	public select(itemValue: T): void {
		const selected = this.value() ?? [];

		if (this.isSelected(itemValue)) {
			this.value.set(selected.filter((d) => !this.isItemEqualToValue()(d, itemValue)) ?? []);
		} else {
			this.value.set([...selected, itemValue]);
		}

		this._onChange?.(this.value() ?? []);
	}

	/** Select the active item with Enter key. */
	public selectActiveItem(): void {
		if (!this.isExpanded()) return;

		const value = this.keyManager.activeItem?.value();

		if (value !== null && value !== undefined) {
			this.select(value);
		} else {
			this.close();
		}
	}

	public open(): void {
		if (this._disabled() || this.isExpanded()) return;

		this._orePopover?.open();
	}

	public close(): void {
		if (this._disabled() || !this.isExpanded()) return;

		this._orePopover?.close();
	}

	public toggle(): void {
		this.isExpanded() ? this.close() : this.open();
	}

	/** CONTROL VALUE ACCESSOR */
	public writeValue(value: T[] | undefined | null): void {
		this.value.set(value);
	}

	public registerOnChange(fn: ChangeFn<T[] | undefined | null>): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: TouchFn): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabled.set(isDisabled);
	}
}
