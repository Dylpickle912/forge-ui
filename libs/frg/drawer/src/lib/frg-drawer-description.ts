import { Directive } from '@angular/core';
import { OreDrawerDescription } from '@forge-ui/ore/drawer';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDrawerDescription]',
	hostDirectives: [OreDrawerDescription],
	host: { 'data-slot': 'drawer-description' },
})
export class FrgDrawerDescription {
	constructor() {
		classes(() => 'forge-drawer-description');
	}
}
