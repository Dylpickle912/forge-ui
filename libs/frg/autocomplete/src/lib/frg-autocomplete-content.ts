import { Directive } from '@angular/core';
import { OreAutocompleteContent } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteContent],frg-autocomplete-content',
	hostDirectives: [OreAutocompleteContent],
})
export class FrgAutocompleteContent {
	constructor() {
		classes(
			() => 'group/autocomplete-content forge-autocomplete-content flex w-(--ore-autocomplete-width) flex-col p-0',
		);
	}
}
