import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreComboboxLabel]',
	host: {
		'[id]': 'id()',
	},
})
export class OreComboboxLabel {
	private static _id = 0;

	/** The id of the combobox label */
	public readonly id = input<string>(`ore-combobox-label-${++OreComboboxLabel._id}`);
}
