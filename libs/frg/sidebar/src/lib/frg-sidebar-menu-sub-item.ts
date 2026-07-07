import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'li[frgSidebarMenuSubItem]',
	host: {
		'data-slot': 'sidebar-menu-sub-item',
		'data-sidebar': 'menu-sub-item',
	},
})
export class FrgSidebarMenuSubItem {
	constructor() {
		classes(() => 'group/menu-sub-item relative');
	}
}
