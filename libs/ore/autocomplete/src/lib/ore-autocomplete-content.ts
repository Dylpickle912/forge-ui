import { computed, Directive } from '@angular/core';
import { injectOreAutocompleteBase } from './ore-autocomplete.token';

@Directive({
	selector: '[oreAutocompleteContent]',
	host: {
		'[attr.data-state]': '_dataState()',
		'[attr.data-empty]': '!_visibleItems() ? "" : null',
		'[style.--ore-autocomplete-width.px]': '_autocompleteWidth()',
	},
})
export class OreAutocompleteContent {
	private readonly _autocomplete = injectOreAutocompleteBase();

	/** Determine if the autocomplete has any visible items */
	protected readonly _visibleItems = this._autocomplete.visibleItems;

	protected readonly _autocompleteWidth = this._autocomplete.searchInputWrapperWidth;

	protected readonly _dataState = computed<'open' | 'closed'>(() =>
		this._autocomplete.isExpanded() ? 'open' : 'closed',
	);
}
