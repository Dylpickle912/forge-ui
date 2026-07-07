import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'div[frgSidebarGroupContent]',
	host: {
		'data-slot': 'sidebar-group-content',
		'data-sidebar': 'group-content',
	},
})
export class FrgSidebarGroupContent {
	constructor() {
		classes(() => 'forge-sidebar-group-content w-full');
	}
}
