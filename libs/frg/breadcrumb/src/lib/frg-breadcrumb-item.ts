import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgBreadcrumbItem]',
	host: {
		'data-slot': 'breadcrumb-item',
	},
})
export class FrgBreadcrumbItem {
	constructor() {
		classes(() => 'forge-breadcrumb-item inline-flex items-center');
	}
}
