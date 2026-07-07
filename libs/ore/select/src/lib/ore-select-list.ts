import { Directive } from '@angular/core';

@Directive({
	selector: '[oreSelectList]',
	host: {
		role: 'listbox',
	},
})
export class OreSelectList {}
