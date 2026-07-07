import { Directive } from '@angular/core';
import { FrgSeparator } from '@forge-ui/frg/separator';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSidebarSeparator],frg-sidebar-separator',
	hostDirectives: [FrgSeparator],
	host: {
		'data-slot': 'sidebar-separator',
		'data-sidebar': 'separator',
	},
})
export class FrgSidebarSeparator {
	constructor() {
		classes(() => 'forge-sidebar-separator w-auto');
	}
}
