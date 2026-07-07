import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemContent],frg-item-content',
	host: { 'data-slot': 'item-content' },
})
export class FrgItemContent {
	constructor() {
		classes(() => 'forge-item-content flex flex-1 flex-col [&+[data-slot=item-content]]:flex-none');
	}
}
