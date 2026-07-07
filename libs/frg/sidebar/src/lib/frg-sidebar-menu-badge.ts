import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSidebarMenuBadge],frg-sidebar-menu-badge',
	host: {
		'data-slot': 'sidebar-menu-badge',
		'data-sidebar': 'menu-badge',
	},
})
export class FrgSidebarMenuBadge {
	constructor() {
		classes(
			() =>
				'forge-sidebar-menu-badge flex items-center justify-center tabular-nums select-none group-data-[collapsible=icon]:hidden',
		);
	}
}
