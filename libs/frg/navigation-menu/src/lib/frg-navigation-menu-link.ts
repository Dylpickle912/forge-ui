import { Directive } from '@angular/core';
import { OreNavigationMenuLink } from '@forge-ui/ore/navigation-menu';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'a[frgNavigationMenuLink]',
	hostDirectives: [{ directive: OreNavigationMenuLink, inputs: ['active'] }],
	host: {
		'data-slot': 'navigation-menu-link',
	},
})
export class FrgNavigationMenuLink {
	constructor() {
		classes(() => 'forge-navigation-menu-link');
	}
}
