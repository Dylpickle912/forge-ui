import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDropdownMenuSeparator],frg-dropdown-menu-separator',
	host: { 'data-slot': 'dropdown-menu-separator' },
})
export class FrgDropdownMenuSeparator {
	constructor() {
		classes(() => 'forge-dropdown-menu-separator block');
	}
}
