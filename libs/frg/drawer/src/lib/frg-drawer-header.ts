import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgDrawerHeader],frg-drawer-header',
	host: { 'data-slot': 'drawer-header' },
})
export class FrgDrawerHeader {
	constructor() {
		classes(() => 'forge-drawer-header flex flex-col');
	}
}
