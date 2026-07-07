import { Directive } from '@angular/core';
import { OreAutocompleteList } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteList]',
	hostDirectives: [{ directive: OreAutocompleteList, inputs: ['id'] }],
	host: { 'data-slot': 'autocomplete-list' },
})
export class FrgAutocompleteList {
	constructor() {
		classes(() => 'forge-autocomplete-list overflow-y-auto overscroll-contain');
	}
}
