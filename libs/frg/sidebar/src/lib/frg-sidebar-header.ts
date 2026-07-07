import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSidebarHeader],frg-sidebar-header',
	host: {
		'data-slot': 'sidebar-header',
		'data-sidebar': 'header',
	},
})
export class FrgSidebarHeader {
	constructor() {
		classes(() => 'forge-sidebar-header flex flex-col');
	}
}
