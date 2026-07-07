import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertTitle]',
	host: {
		'data-slot': 'alert-title',
	},
})
export class FrgAlertTitle {
	constructor() {
		classes(() => 'forge-alert-title [&_a]:hover:text-foreground [&_a]:underline [&_a]:underline-offset-3');
	}
}
