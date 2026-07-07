import { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import type { BooleanInput } from '@angular/cdk/coercion';
import {
	afterNextRender,
	booleanAttribute,
	computed,
	contentChild,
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
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OreFieldControl, provideOreLabelable } from '@forge-ui/ore/field';
import { type ChangeFn, type TouchFn } from '@forge-ui/ore/forms';
import { OrePopover } from '@forge-ui/ore/popover';
import { OreComboboxContent } from './ore-combobox-content';
import type { OreComboboxInput } from './ore-combobox-input';
import { type OreComboboxItem } from './ore-combobox-item';
import { OreComboboxItemToken } from './ore-combobox-item.token';
import {
	type OreComboboxBase,
	type ComboboxFilter,
	type ComboboxFilterOptions,
	ComboboxInputMode,
	type ComboboxItemEqualToValue,
	type ComboboxItemToString,
	injectOreComboboxConfig,
	provideOreComboboxBase,
} from './ore-combobox.token';

export const BRN_COMBOBOX_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => OreCombobox),
	multi: true,
};

@Directive({
	selector: '[oreCombobox]',
	providers: [BRN_COMBOBOX_VALUE_ACCESSOR, provideOreComboboxBase(OreCombobox), provideOreLabelable(OreCombobox)],
	hostDirectives: [OreFieldControl],
	host: {
		'(focusout)': '_onFocusOut($event)',
	},
})
export class OreCombobox<T> implements OreComboboxBase<T>, ControlValueAccessor {
	private readonly _injector = inject(Injector);
	private readonly _fieldControl = inject(OreFieldControl, { optional: true });

	private readonly _config = injectOreComboboxConfig<T>();

	/** Access the popover if present */
	private readonly _orePopover = inject(OrePopover, { optional: true });

	public readonly controlState = this._fieldControl?.controlState;

	/** Whether the combobox is disabled */
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	protected readonly _disabled = linkedSignal(this.disabled);

	/** @internal The disabled state as a readonly signal */
	public readonly disabledState = this._disabled.asReadonly();

	/** Options for filtering the combobox items */
	public readonly filterOptions = input<ComboboxFilterOptions>({});

	/** @internal The collator used for string comparison */
	public readonly collator = computed(() => {
		const options = this.filterOptions();
		const mergedOptions = { ...this._config.filterOptions, ...options };
		return new Intl.Collator(options.locale, mergedOptions);
	});

	/** A function to compare an item with the selected value. */
	public readonly isItemEqualToValue = input<ComboboxItemEqualToValue<T>>(this._config.isItemEqualToValue);

	/** A function to convert an item to a string for display. */
	public readonly itemToString = input<ComboboxItemToString<T> | undefined>(this._config.itemToString);

	/** A custom filter function to use when searching. */
	public readonly filter = input<ComboboxFilter<T>>(this._config.filter);

	/** Whether to auto-highlight the first matching item. */
	public readonly autoHighlight = input<boolean, BooleanInput>(this._config.autoHighlight, {
		transform: booleanAttribute,
	});

	/** Whether to close the popover after selecting an item. */
	public readonly closeOnSelect = input<boolean, BooleanInput>(this._config.closeOnSelect, {
		transform: booleanAttribute,
	});

	/** The selected value of the combobox. */
	public readonly value = model<T | undefined | null>(null);

	public readonly hasValue = computed(() => this.value() !== null && this.value() !== undefined);

	/** The current search query. */
	public readonly search = model<string>('');

	private readonly _inputWidth = signal<number | null>(null);

	/** @internal The width of the search input wrapper */
	public readonly searchInputWrapperWidth = this._inputWidth.asReadonly();

	/** @internal Access all the items within the combobox */
	public readonly items = contentChildren<OreComboboxItem<T>>(OreComboboxItemToken, {
		descendants: true,
	});

	private readonly _content = contentChild<OreComboboxContent>(OreComboboxContent, {
		descendants: true,
	});

	/** Determine if the combobox has any visible items */
	public readonly visibleItems = computed(() => this.items().some((item) => item.visible()));

	/** @internal The key manager for managing active descendant */
	public readonly keyManager = new ActiveDescendantKeyManager(this.items, this._injector);

	/** @internal Whether the combobox is expanded */
	public readonly isExpanded = computed(() => this._orePopover?.stateComputed() === 'open');

	private readonly _comboboxInput = signal<OreComboboxInput<T> | undefined>(undefined);

	public readonly mode = computed<ComboboxInputMode>(() => this._comboboxInput()?.mode() || 'combobox');

	public readonly labelableId = computed(() => this._comboboxInput()?.id());

	protected _onChange?: ChangeFn<T | undefined | null>;
	protected _onTouched?: TouchFn;

	constructor() {
		this.keyManager
			.withVerticalOrientation()
			.withHomeAndEnd()
			.withWrap()
			.skipPredicate((item) => item.disabled || !item.visible());

		this._orePopover?.closed.subscribe(() => {
			this.search.set('');
			this.keyManager.setActiveItem(-1);
		});

		afterNextRender(() => {
			effect(
				() => {
					if (!this.autoHighlight() || !this.isExpanded() || !this.search()) return;

					const hasVisibleItems = this.visibleItems();

					untracked(() => {
						if (hasVisibleItems) {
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

	public registerComboboxInput(input: OreComboboxInput<T>): void {
		this._comboboxInput.set(input);
	}

	public updateInputWidth(width: number | null): void {
		this._inputWidth.set(width);
	}

	public isSelected(itemValue: T): boolean {
		return this.isItemEqualToValue()(itemValue, this.value());
	}

	public select(itemValue: T): void {
		this.value.set(itemValue);
		this._onChange?.(itemValue);
		if (this.closeOnSelect()) {
			this.close();
		}
	}

	/** Select the active item with Enter key. */
	public selectActiveItem(): void {
		if (!this.isExpanded()) return;

		const value = this.keyManager.activeItem?.value();

		if (value) {
			this.select(value);
		} else {
			this.close();
		}
	}

	public resetValue(): void {
		this.value.set(null);
		this._onChange?.(null);
	}

	public resetSearch(): void {
		this.search.set('');
	}

	public removeValue(_: T): void {
		console.warn('OreComboboxChipRemove only works with multiple selection comboboxes.');
	}

	public removeLastSelectedItem(): void {
		console.warn('OreComboboxChipInput only works with multiple selection comboboxes.');
	}

	public open(): void {
		if (this._disabled() || this.isExpanded()) return;

		this._orePopover?.open();
	}

	/** CONTROL VALUE ACCESSOR */
	public writeValue(value: T | undefined | null): void {
		this.value.set(value);
	}

	public registerOnChange(fn: ChangeFn<T | undefined | null>): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: TouchFn): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabled.set(isDisabled);
	}

	protected _onFocusOut(event: FocusEvent): void {
		const currentTarget = event.currentTarget as HTMLElement;
		const focusedEl = event.relatedTarget as HTMLElement | null;
		const contentEl = this._content()?.el.nativeElement;

		if (!currentTarget.contains(focusedEl) && !contentEl?.contains(focusedEl)) {
			if (this.isExpanded()) {
				this._orePopover?.close();
			}
			this._onTouched?.();
		}
	}

	private close(): void {
		if (this._disabled() || !this.isExpanded()) return;

		this._orePopover?.close();
	}
}
