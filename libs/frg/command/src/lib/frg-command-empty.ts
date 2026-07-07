import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandEmpty]',
	host: {
		'data-slot': 'command-empty',
	},
})
export class FrgCommandEmpty {
	constructor() {
		classes(() => 'forge-command-empty');
	}
}
