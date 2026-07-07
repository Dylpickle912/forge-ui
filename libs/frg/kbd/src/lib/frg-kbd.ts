import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'kbd[frgKbd]',
	host: {
		'data-slot': 'kbd',
	},
})
export class FrgKbd {
	constructor() {
		classes(() => 'forge-kbd pointer-events-none inline-flex items-center justify-center select-none');
	}
}
