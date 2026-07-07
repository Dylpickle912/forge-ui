import { Directive } from '@angular/core';
import { OreAutocompleteStatus } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteStatus],frg-autocomplete-status',
	hostDirectives: [OreAutocompleteStatus],
	host: { 'data-slot': 'autocomplete-status' },
})
export class FrgAutocompleteStatus {
	constructor() {
		classes(() => 'forge-autocomplete-status flex w-full items-center justify-center text-center');
	}
}
