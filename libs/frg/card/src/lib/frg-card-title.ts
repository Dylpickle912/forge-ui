import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCardTitle]',
	host: { 'data-slot': 'card-title' },
})
export class FrgCardTitle {
	constructor() {
		classes(() => 'forge-card-title');
	}
}
