import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCommandGroupLabel],frg-command-group-label',
	host: {
		'data-slot': 'command-group-label',
		role: 'presentation',
	},
})
export class FrgCommandGroupLabel {
	constructor() {
		classes(() => 'inline-block');
	}
}
