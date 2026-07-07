import { Directive, input } from '@angular/core';

@Directive({
	selector: '[oreAutocompleteLabel]',
	host: {
		'[id]': 'id()',
	},
})
export class OreAutocompleteLabel {
	private static _id = 0;

	/** The id of the autocomplete label */
	public readonly id = input<string>(`ore-autocomplete-label-${++OreAutocompleteLabel._id}`);
}
