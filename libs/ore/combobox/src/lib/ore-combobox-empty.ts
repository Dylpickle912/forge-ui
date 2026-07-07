import { Directive } from '@angular/core';

@Directive({
	selector: '[oreComboboxEmpty]',
	host: {
		role: 'status',
		'aria-live': 'polite',
		'aria-atomic': 'true',
	},
})
export class OreComboboxEmpty {}
