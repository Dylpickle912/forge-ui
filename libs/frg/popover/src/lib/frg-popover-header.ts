import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgPopoverHeader],frg-popover-header',
	host: { 'data-slot': 'popover-header' },
})
export class FrgPopoverHeader {
	constructor() {
		classes(() => 'forge-popover-header');
	}
}
