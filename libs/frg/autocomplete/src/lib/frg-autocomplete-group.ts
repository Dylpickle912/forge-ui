import { Directive } from '@angular/core';
import { OreAutocompleteGroup } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteGroup]',
	hostDirectives: [OreAutocompleteGroup],
	host: { 'data-slot': 'autocomplete-group' },
})
export class FrgAutocompleteGroup {
	constructor() {
		classes(() => 'data-hidden:hidden');
	}
}
