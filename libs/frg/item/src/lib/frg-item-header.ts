import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemHeader],frg-item-header',
	host: { 'data-slot': 'item-header' },
})
export class FrgItemHeader {
	constructor() {
		classes(() => 'forge-item-header flex basis-full items-center justify-between');
	}
}
