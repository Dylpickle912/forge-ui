import { Directive } from '@angular/core';

@Directive({
	selector: '[oreAutocompleteEmpty]',
	host: {
		role: 'status',
		'aria-live': 'polite',
		'aria-atomic': 'true',
	},
})
export class OreAutocompleteEmpty {}
