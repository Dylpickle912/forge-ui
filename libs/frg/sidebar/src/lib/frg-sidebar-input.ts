import { Directive } from '@angular/core';
import { FrgInput } from '@forge-ui/frg/input';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'input[frgSidebarInput]',
	hostDirectives: [FrgInput],
	host: {
		'data-slot': 'sidebar-input',
		'data-sidebar': 'input',
	},
})
export class FrgSidebarInput {
	constructor() {
		classes(() => 'forge-sidebar-input');
	}
}
