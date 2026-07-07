import { Directive } from '@angular/core';

@Directive({
	selector: '[oreAutocompleteStatus]',
	host: {
		role: 'status',
		'aria-live': 'polite',
		'aria-atomic': 'true',
	},
})
export class OreAutocompleteStatus {}
