import { Directive } from '@angular/core';
import { OreAutocompleteEmpty } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteEmpty],frg-autocomplete-empty',
	hostDirectives: [OreAutocompleteEmpty],
	host: { 'data-slot': 'autocomplete-empty' },
})
export class FrgAutocompleteEmpty {
	constructor() {
		classes(() => 'forge-autocomplete-empty');
	}
}
