import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreNavigationMenuItem } from './ore-navigation-menu-item';

export const OreNavigationMenuItemToken = new InjectionToken<OreNavigationMenuItem>('OreNavigationMenuItemToken');

export function injectOreNavigationMenuItem(): OreNavigationMenuItem {
	return inject(OreNavigationMenuItemToken);
}

export function provideOreNavigationMenuItem(navigationMenuItem: Type<OreNavigationMenuItem>): ExistingProvider {
	return { provide: OreNavigationMenuItemToken, useExisting: navigationMenuItem };
}
