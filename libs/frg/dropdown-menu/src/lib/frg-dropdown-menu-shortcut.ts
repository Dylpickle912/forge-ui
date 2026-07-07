import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDropdownMenuShortcut],frg-dropdown-menu-shortcut',
	host: { 'data-slot': 'dropdown-menu-shortcut' },
})
export class FrgDropdownMenuShortcut {
	constructor() {
		classes(() => 'forge-dropdown-menu-shortcut');
	}
}
