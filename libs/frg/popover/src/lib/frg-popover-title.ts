import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgPopoverTitle]',
	host: { 'data-slot': 'popover-title' },
})
export class FrgPopoverTitle {
	constructor() {
		classes(() => 'forge-popover-title');
	}
}
