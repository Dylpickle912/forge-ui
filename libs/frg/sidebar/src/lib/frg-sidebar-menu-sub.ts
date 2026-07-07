import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ul[frgSidebarMenuSub]',
	host: {
		'data-slot': 'sidebar-menu-sub',
		'data-sidebar': 'menu-sub',
	},
})
export class FrgSidebarMenuSub {
	constructor() {
		classes(() => 'forge-sidebar-menu-sub flex min-w-0 flex-col');
	}
}
