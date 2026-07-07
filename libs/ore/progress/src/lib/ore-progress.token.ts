import { type ExistingProvider, InjectionToken, type Type, inject } from '@angular/core';
import type { OreProgress } from './ore-progress';

const OreProgressToken = new InjectionToken<OreProgress>('OreProgressComponent');

export function provideOreProgress(progress: Type<OreProgress>): ExistingProvider {
	return { provide: OreProgressToken, useExisting: progress };
}

export function injectOreProgress(): OreProgress {
	return inject(OreProgressToken);
}
