import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgSidebarFooter],frg-sidebar-footer',
	host: {
		'data-slot': 'sidebar-footer',
		'data-sidebar': 'footer',
	},
})
export class FrgSidebarFooter {
	constructor() {
		classes(() => 'forge-sidebar-footer flex flex-col');
	}
}
