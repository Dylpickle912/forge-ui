import { Directive, input } from '@angular/core';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({
	selector: '[oreComboboxList]',
	host: {
		role: 'listbox',
		tabIndex: '-1',
		'aria-orientation': 'vertical',
		'[id]': 'id()',
		'[attr.data-empty]': '!_visibleItems() ? "" : null',
	},
})
export class OreComboboxList {
	private static _id = 0;

	private readonly _combobox = injectOreComboboxBase();

	/** Determine if the combobox has any visible items */
	protected readonly _visibleItems = this._combobox.visibleItems;

	/** The id of the combobox list */
	public readonly id = input<string>(`ore-combobox-list-${++OreComboboxList._id}`);
}
