import { type ExistingProvider, inject, InjectionToken, type Signal, type Type } from '@angular/core';

/** The shared surface sub-primitives (area, hue, alpha, input, trigger) use to talk to the picker. */
export interface OreColorPickerBase {
	/** hue in [0, 360) */
	hue: Signal<number>;
	/** saturation in [0, 1] */
	saturation: Signal<number>;
	/** value / brightness in [0, 1] */
	brightness: Signal<number>;
	/** alpha in [0, 1] */
	alpha: Signal<number>;
	/** current colour as a hex string */
	hex: Signal<string>;
	/** the fully-opaque colour at the current hue (for the saturation/value area background) */
	hueColor: Signal<string>;
	/** a readable thumb colour on top of the current colour */
	thumbColor: Signal<string>;
	disabledState: Signal<boolean>;
	isExpanded: Signal<boolean>;

	setHue: (hue: number) => void;
	setSaturationBrightness: (saturation: number, brightness: number) => void;
	setAlpha: (alpha: number) => void;
	/** Apply a hex string. Returns false when the string can't be parsed. */
	setHex: (hex: string) => boolean;
	open: () => void;
	close: () => void;
	toggle: () => void;
}

export const OreColorPickerBaseToken = new InjectionToken<OreColorPickerBase>('OreColorPickerBaseToken');

export function provideOreColorPickerBase(instance: Type<OreColorPickerBase>): ExistingProvider {
	return { provide: OreColorPickerBaseToken, useExisting: instance };
}

export function injectOreColorPickerBase(): OreColorPickerBase {
	return inject(OreColorPickerBaseToken);
}
