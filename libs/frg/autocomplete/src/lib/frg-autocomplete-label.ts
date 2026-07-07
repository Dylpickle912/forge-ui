import { Directive } from '@angular/core';
import { OreAutocompleteLabel } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteLabel]',
	hostDirectives: [{ directive: OreAutocompleteLabel, inputs: ['id'] }],
	host: { 'data-slot': 'autocomplete-label' },
})
export class FrgAutocompleteLabel {
	constructor() {
		classes(() => 'forge-autocomplete-label');
	}
}
