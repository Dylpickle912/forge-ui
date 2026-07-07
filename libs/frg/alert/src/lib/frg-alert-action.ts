import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAlertAction]',
	host: {
		'data-slot': 'alert-action',
	},
})
export class FrgAlertAction {
	constructor() {
		classes(() => 'forge-alert-action');
	}
}
