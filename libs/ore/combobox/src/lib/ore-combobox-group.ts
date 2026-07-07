import { computed, contentChild, contentChildren, Directive } from '@angular/core';
import { OreComboboxItemToken } from './ore-combobox-item.token';
import { OreComboboxLabel } from './ore-combobox-label';

@Directive({
	selector: '[oreComboboxGroup]',
	host: {
		role: 'group',
		'[attr.data-hidden]': '!_visible() ? "" : null',
		'[attr.aria-labelledby]': '_labelledBy()',
	},
})
export class OreComboboxGroup {
	/** Get the items in the group */
	private readonly _items = contentChildren(OreComboboxItemToken, {
		descendants: true,
	});

	/** Determine if there are any visible items in the group */
	protected readonly _visible = computed(() => this._items().some((item) => item.visible()));

	/** Get the label associated with the group */
	private readonly _label = contentChild(OreComboboxLabel);

	protected readonly _labelledBy = computed(() => {
		const label = this._label();
		return label ? label.id() : null;
	});
}
