import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreSliderTrack } from './ore-slider-track';

export const OreSliderTrackToken = new InjectionToken<OreSliderTrack>('OreSliderTrackToken');

export function provideOreSliderTrack(slider: Type<OreSliderTrack>): ExistingProvider {
	return { provide: OreSliderTrackToken, useExisting: slider };
}

export function injectOreSliderTrack(): OreSliderTrack {
	return inject(OreSliderTrackToken);
}
