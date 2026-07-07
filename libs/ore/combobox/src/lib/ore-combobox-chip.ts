import { Directive, input } from '@angular/core';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: '[oreComboboxChip]',
	host: {
		tabindex: '-1',
		'[attr.data-disabled]': '_disabled() ? "" : null',
		'[attr.aria-disabled]': '_disabled() ? "true" : null',
	},
})
export class OreComboboxChip<T> {
	private readonly _combobox = injectOreComboboxBase<T>();

	protected readonly _disabled = this._combobox.disabledState;

	public readonly value = input.required<T>();
}
