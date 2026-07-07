import { computed, Directive } from '@angular/core';
import { injectOreNavigationMenu } from './ore-navigation-menu.token';

@Directive({
	selector: 'ul[oreNavigationMenuList]',
	host: {
		'[attr.data-orientation]': '_orientation()',
		'data-slot': 'navigation-menu-list',
	},
})
export class OreNavigationMenuList {
	private readonly _navigationMenu = injectOreNavigationMenu();

	protected readonly _orientation = computed(() => this._navigationMenu.context().orientation);
}
