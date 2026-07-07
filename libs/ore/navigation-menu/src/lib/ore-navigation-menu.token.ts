import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreNavigationMenu } from './ore-navigation-menu';

export const OreNavigationMenuToken = new InjectionToken<OreNavigationMenu>('OreNavigationMenuToken');

export function injectOreNavigationMenu(): OreNavigationMenu {
	return inject(OreNavigationMenuToken);
}

export function provideOreNavigationMenu(navigationMenu: Type<OreNavigationMenu>): ExistingProvider {
	return { provide: OreNavigationMenuToken, useExisting: navigationMenu };
}
