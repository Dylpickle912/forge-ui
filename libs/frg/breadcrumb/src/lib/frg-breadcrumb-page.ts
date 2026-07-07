import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgBreadcrumbPage]',
	host: {
		'data-slot': 'breadcrumb-page',
		role: 'link',
		'aria-disabled': 'true',
		'aria-current': 'page',
	},
})
export class FrgBreadcrumbPage {
	constructor() {
		classes(() => 'forge-breadcrumb-page');
	}
}
