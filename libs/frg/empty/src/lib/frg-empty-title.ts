import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgEmptyTitle]',
	host: { 'data-slot': 'empty-title' },
})
export class FrgEmptyTitle {
	constructor() {
		classes(() => 'forge-empty-title');
	}
}
