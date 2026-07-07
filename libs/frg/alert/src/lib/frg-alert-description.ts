import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertDescription]',
	host: {
		'data-slot': 'alert-description',
	},
})
export class FrgAlertDescription {
	constructor() {
		classes(() => 'forge-alert-description [&_a]:hover:text-foreground [&_a]:underline [&_a]:underline-offset-3');
	}
}
