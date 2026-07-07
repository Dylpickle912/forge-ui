import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgBreadcrumbList]',
	host: {
		'data-slot': 'breadcrumb-list',
	},
})
export class FrgBreadcrumbList {
	constructor() {
		classes(() => 'forge-breadcrumb-list flex flex-wrap items-center wrap-break-word');
	}
}
