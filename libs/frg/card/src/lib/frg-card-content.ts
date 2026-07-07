import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCardContent]',
	host: { 'data-slot': 'card-content' },
})
export class FrgCardContent {
	constructor() {
		classes(() => 'forge-card-content');
	}
}
