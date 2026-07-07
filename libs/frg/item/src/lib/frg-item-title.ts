import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemTitle],frg-item-title',
	host: { 'data-slot': 'item-title' },
})
export class FrgItemTitle {
	constructor() {
		classes(() => 'forge-item-title line-clamp-1 flex w-fit items-center');
	}
}
