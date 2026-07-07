import { type FactoryProvider, inject, InjectionToken } from '@angular/core';
import type { Subject } from 'rxjs';

export interface OreParentNavMenu {
	subNavVisible$: Subject<boolean>;
}

export const OreParentNavMenu = new InjectionToken<OreParentNavMenu>('OreParentNavMenu');

export function injectOreParentNavMenu(): OreParentNavMenu | null {
	return inject(OreParentNavMenu, { optional: true });
}

export function provideOreParentNavMenu(parentNavMenu: () => OreParentNavMenu): FactoryProvider {
	return { provide: OreParentNavMenu, useFactory: parentNavMenu };
}
