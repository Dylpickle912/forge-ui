import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSidebarGroup],frg-sidebar-group',
	host: {
		'data-slot': 'sidebar-group',
		'data-sidebar': 'group',
	},
})
export class FrgSidebarGroup {
	constructor() {
		classes(() => 'forge-sidebar-group relative flex w-full min-w-0 flex-col');
	}
}
