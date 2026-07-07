import { CdkMenuGroup } from '@angular/cdk/menu';
import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDropdownMenuGroup],frg-dropdown-menu-group',
	hostDirectives: [CdkMenuGroup],
	host: { 'data-slot': 'dropdown-menu-group' },
})
export class FrgDropdownMenuGroup {
	constructor() {
		classes(() => 'block');
	}
}
