import { computed, contentChild, contentChildren, Directive } from '@angular/core';
import { OreAutocompleteItemToken } from './ore-autocomplete-item.token';
import { OreAutocompleteLabel } from './ore-autocomplete-label';

@Directive({
	selector: '[oreAutocompleteGroup]',
	host: {
		role: 'group',
		'[attr.data-hidden]': '!_visible() ? "" : null',
		'[attr.aria-labelledby]': '_labelledBy()',
	},
})
export class OreAutocompleteGroup {
	/** Get the items in the group */
	private readonly _items = contentChildren(OreAutocompleteItemToken, {
		descendants: true,
	});

	/** Determine if there are any visible items in the group */
	protected readonly _visible = computed(() => this._items().length > 0);

	/** Get the label associated with the group */
	private readonly _label = contentChild(OreAutocompleteLabel);

	protected readonly _labelledBy = computed(() => {
		const label = this._label();
		return label ? label.id() : null;
	});
}
