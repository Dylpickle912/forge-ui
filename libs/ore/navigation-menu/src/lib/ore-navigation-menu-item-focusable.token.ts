import type { FocusableOption } from '@angular/cdk/a11y';
import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';

export const OreNavigationMenuFocusable = new InjectionToken<FocusableOption>('OreNavigationMenuFocusable');

export function provideOreNavigationMenuFocusable<T extends FocusableOption>(focusable: Type<T>): ExistingProvider {
	return { provide: OreNavigationMenuFocusable, useExisting: focusable };
}
