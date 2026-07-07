import { Directive } from '@angular/core';
import { OreNavigationMenuList } from '@forge-ui/ore/navigation-menu';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ul[frgNavigationMenuList]',
	hostDirectives: [
		{
			directive: OreNavigationMenuList,
		},
	],
	host: {
		'data-slot': 'navigation-menu-list',
	},
})
export class FrgNavigationMenuList {
	constructor() {
		classes(() => [
			'forge-navigation-menu-list group flex flex-1 list-none items-center justify-center',
			'data-[orientation=vertical]:flex-col',
		]);
	}
}
