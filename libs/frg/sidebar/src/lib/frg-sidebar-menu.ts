import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ul[frgSidebarMenu]',
	host: {
		'data-slot': 'sidebar-menu',
		'data-sidebar': 'menu',
	},
})
export class FrgSidebarMenu {
	constructor() {
		classes(() => 'forge-sidebar-menu flex w-full min-w-0 flex-col');
	}
}
