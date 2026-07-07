import { type ExistingProvider, InjectionToken, type Type } from '@angular/core';
import type { OreCommandInput } from './ore-command-input';

export const OreCommandInputToken = new InjectionToken<OreCommandInput>('OreCommandInputToken');

export function provideOreCommandInput(command: Type<OreCommandInput>): ExistingProvider {
	return { provide: OreCommandInputToken, useExisting: command };
}
