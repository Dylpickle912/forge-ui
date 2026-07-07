import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgButtonGroupText],frg-button-group-text',
	host: {
		'data-slot': 'button-group-text',
	},
})
export class FrgButtonGroupText {
	constructor() {
		classes(() => 'forge-button-group-text flex items-center [&_ng-icon]:pointer-events-none');
	}
}
