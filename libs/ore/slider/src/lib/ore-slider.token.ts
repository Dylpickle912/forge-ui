import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreSlider } from './ore-slider';

const OreSliderToken = new InjectionToken<OreSlider>('OreSliderToken');

export function provideOreSlider(slider: Type<OreSlider>): ExistingProvider {
	return { provide: OreSliderToken, useExisting: slider };
}

export function injectOreSlider(): OreSlider {
	return inject(OreSliderToken);
}
