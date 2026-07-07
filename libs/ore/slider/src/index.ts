import { OreSlider } from './lib/ore-slider';
import { OreSliderRange } from './lib/ore-slider-range';
import { OreSliderThumb } from './lib/ore-slider-thumb';
import { OreSliderTick } from './lib/ore-slider-tick';
import { OreSliderTrack } from './lib/ore-slider-track';

export * from './lib/ore-slider';
export * from './lib/ore-slider-range';
export * from './lib/ore-slider-thumb';
export * from './lib/ore-slider-tick';
export * from './lib/ore-slider-track';
export * from './lib/ore-slider-track.token';
export * from './lib/ore-slider.token';

export const OreSliderImports = [OreSlider, OreSliderTrack, OreSliderThumb, OreSliderRange, OreSliderTick] as const;
