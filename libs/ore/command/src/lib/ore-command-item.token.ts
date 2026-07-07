import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';
import type { OreCommandItem } from './ore-command-item';

export const OreCommandItemToken = new InjectionToken<OreCommandItem>('OreCommandItemToken');

export function provideOreCommandItem(command: Type<OreCommandItem>): ExistingProvider {
	return { provide: OreCommandItemToken, useExisting: command };
}
