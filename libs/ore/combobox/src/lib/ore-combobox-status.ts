import { Directive } from '@angular/core';

@Directive({
	selector: '[oreComboboxStatus]',
	host: {
		role: 'status',
		'aria-live': 'polite',
		'aria-atomic': 'true',
	},
})
export class OreComboboxStatus {}
