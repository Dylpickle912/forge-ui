import { Directive } from '@angular/core';
import { OreDrawerTitle } from '@forge-ui/ore/drawer';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDrawerTitle]',
	hostDirectives: [OreDrawerTitle],
	host: { 'data-slot': 'drawer-title' },
})
export class FrgDrawerTitle {
	constructor() {
		classes(() => 'forge-drawer-title');
	}
}
