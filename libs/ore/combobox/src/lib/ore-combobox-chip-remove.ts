import { Directive, inject } from '@angular/core';
import { OreComboboxChip } from './ore-combobox-chip';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: 'button[oreComboboxChipRemove]',
	host: {
		type: 'button',
		tabindex: '-1',
		'aria-disabled': 'true',
		'[attr.data-disabled]': '_disabled() ? "" : null',
		'[attr.aria-disabled]': '_disabled() ? "true" : null',
		'[attr.disabled]': '_disabled() ? "" : null',
		'(click)': 'removeChip($event)',
	},
})
export class OreComboboxChipRemove<T> {
	private readonly _combobox = injectOreComboboxBase<T>();

	private readonly _chip = inject(OreComboboxChip<T>);

	protected readonly _disabled = this._combobox.disabledState;

	protected removeChip(event: Event) {
		event.stopPropagation();

		if (this._combobox.disabledState()) {
			return;
		}

		const value = this._chip.value();
		this._combobox.removeValue(value);
	}
}
