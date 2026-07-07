import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'li[frgSidebarMenuItem]',
	host: {
		'data-slot': 'sidebar-menu-item',
		'data-sidebar': 'menu-item',
	},
})
export class FrgSidebarMenuItem {
	constructor() {
		classes(() => 'group/menu-item relative');
	}
}
