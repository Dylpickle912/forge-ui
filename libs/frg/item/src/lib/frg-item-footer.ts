import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgItemFooter],frg-item-footer',
	host: { 'data-slot': 'item-footer' },
})
export class FrgItemFooter {
	constructor() {
		classes(() => 'forge-item-footer flex basis-full items-center justify-between');
	}
}
