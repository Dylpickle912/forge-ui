import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreCommandList]',
	host: {
		role: 'listbox',
		'[id]': 'id()',
	},
})
export class OreCommandList {
	private static _id = 0;

	/** The id of the command list */
	public readonly id = input<string>(`ore-command-list-${++OreCommandList._id}`);
}
