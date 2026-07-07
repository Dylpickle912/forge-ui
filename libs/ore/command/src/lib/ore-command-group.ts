import { computed, contentChildren, Directive, input } from '@angular/core';
import { OreCommandItemToken } from './ore-command-item.token';

@Directive({
	selector: '[oreCommandGroup]',
	host: {
		role: 'group',
		'[attr.data-hidden]': '!_visible() ? true : null',
		'[id]': 'id()',
	},
})
export class OreCommandGroup {
	private static _id = 0;

	/** The id of the command list */
	public readonly id = input<string>(`ore-command-group-${++OreCommandGroup._id}`);

	/** Get the items in the group */
	private readonly _items = contentChildren(OreCommandItemToken, {
		descendants: true,
	});

	/** Determine if there are any visible items in the group */
	protected readonly _visible = computed(() => this._items().some((item) => item.visible()));
}
