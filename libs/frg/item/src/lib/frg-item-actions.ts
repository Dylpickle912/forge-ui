import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemActions],frg-item-actions',
	host: { 'data-slot': 'item-actions' },
})
export class FrgItemActions {
	constructor() {
		classes(() => 'forge-item-actions flex items-center');
	}
}
