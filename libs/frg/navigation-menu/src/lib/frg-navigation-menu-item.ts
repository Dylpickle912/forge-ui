import { Directive } from '@angular/core';
import { OreNavigationMenuItem } from '@forge-ui/ore/navigation-menu';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'li[frgNavigationMenuItem]',
	hostDirectives: [{ directive: OreNavigationMenuItem, inputs: ['id'] }],
	host: {
		'data-slot': 'navigation-menu-item',
	},
})
export class FrgNavigationMenuItem {
	constructor() {
		classes(() => 'relative has-[:focus]:z-10 data-active:z-10');
	}
}
