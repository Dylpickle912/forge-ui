import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'kbd[frgKbdGroup]',
	host: {
		'data-slot': 'kbd-group',
	},
})
export class FrgKbdGroup {
	constructor() {
		classes(() => 'forge-kbd-group inline-flex items-center');
	}
}
