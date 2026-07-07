import { inject, InjectionToken, type ValueProvider } from '@angular/core';
import type { OreOverlayOptions } from './ore-overlay-options';

export type OreOverlayDefaultOptions = Omit<OreOverlayOptions, 'direction' | 'id' | 'providers'>;

const createDefaultOptions = (): OreOverlayDefaultOptions => ({
	attachPositions: [],
	attachTo: null,
	autoFocus: false,
	backdropClass: '',
	closeOnOutsidePointerEvents: false,
	disableClose: false,
	hasBackdrop: false,
	panelClass: '',
	positionStrategy: null,
	role: null,
	scrollStrategy: null,
});

const cloneDefaultOptions = (options: OreOverlayDefaultOptions): OreOverlayDefaultOptions => ({
	...options,
	attachPositions: [...options.attachPositions],
});

export const defaultOptions: OreOverlayDefaultOptions = createDefaultOptions();

export const BRN_OVERLAY_DEFAULT_OPTIONS = new InjectionToken<OreOverlayDefaultOptions>('ore-overlay-default-options', {
	providedIn: 'root',
	factory: createDefaultOptions,
});

export function provideOreOverlayDefaultOptions(options: Partial<OreOverlayDefaultOptions>): ValueProvider {
	return {
		provide: BRN_OVERLAY_DEFAULT_OPTIONS,
		useValue: cloneDefaultOptions({ ...createDefaultOptions(), ...options }),
	};
}

export function injectOreOverlayDefaultOptions(): OreOverlayDefaultOptions {
	return cloneDefaultOptions(inject(BRN_OVERLAY_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions);
}

export const BRN_OVERLAY_DATA = new InjectionToken<unknown>('ore-overlay-data');

export function injectOreOverlayContext<OverlayContext = unknown>() {
	return inject(BRN_OVERLAY_DATA) as OverlayContext;
}
