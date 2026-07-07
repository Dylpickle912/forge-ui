import { Directive } from '@angular/core';
import { OreAutocompleteSeparator } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAutocompleteSeparator]',
	hostDirectives: [{ directive: OreAutocompleteSeparator, inputs: ['orientation'] }],
	host: { 'data-slot': 'autocomplete-separator' },
})
export class FrgAutocompleteSeparator {
	constructor() {
		classes(() => 'forge-autocomplete-separator');
	}
}
