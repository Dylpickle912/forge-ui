import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgCardFooter],frg-card-footer',
	host: { 'data-slot': 'card-footer' },
})
export class FrgCardFooter {
	constructor() {
		classes(() => 'forge-card-footer flex items-center');
	}
}
