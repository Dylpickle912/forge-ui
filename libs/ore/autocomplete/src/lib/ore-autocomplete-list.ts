import { Directive, input } from '@angular/core';
import { injectOreAutocompleteBase } from './ore-autocomplete.token';

@Directive({
	selector: '[oreAutocompleteList]',
	host: {
		role: 'listbox',
		tabIndex: '-1',
		'aria-orientation': 'vertical',
		'[id]': 'id()',
		'[attr.data-empty]': '!_visibleItems() ? "" : null',
	},
})
export class OreAutocompleteList {
	private static _id = 0;

	private readonly _autocomplete = injectOreAutocompleteBase();

	/** Determine if the autocomplete has any visible items */
	protected readonly _visibleItems = this._autocomplete.visibleItems;

	/** The id of the autocomplete list */
	public readonly id = input<string>(`ore-autocomplete-list-${++OreAutocompleteList._id}`);
}
