import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'div[frgSidebarGroupLabel], button[frgSidebarGroupLabel]',
	host: {
		'data-slot': 'sidebar-group-label',
		'data-sidebar': 'group-label',
	},
})
export class FrgSidebarGroupLabel {
	constructor() {
		classes(() => 'forge-sidebar-group-label flex shrink-0 items-center outline-hidden [&>ng-icon]:shrink-0');
	}
}
