import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCardDescription]',
	host: { 'data-slot': 'card-description' },
})
export class FrgCardDescription {
	constructor() {
		classes(() => 'forge-card-description');
	}
}
