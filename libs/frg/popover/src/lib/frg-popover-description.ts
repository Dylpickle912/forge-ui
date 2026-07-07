import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgPopoverDescription]',
	host: { 'data-slot': 'popover-description' },
})
export class FrgPopoverDescription {
	constructor() {
		classes(() => 'forge-popover-description');
	}
}
