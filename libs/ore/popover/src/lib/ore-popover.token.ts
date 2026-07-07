import { inject, InjectionToken, type ValueProvider } from '@angular/core';
import { type OreOverlayDefaultOptions, defaultOptions as overlayDefaultOptions } from '@forge-ui/ore/overlay';

export type OrePopoverAlign = 'start' | 'center' | 'end';

export interface OrePopoverConfig {
	align: OrePopoverAlign;
	sideOffset: number;
	offsetX: number;
}

const defaultConfig: OrePopoverConfig = {
	align: 'center',
	sideOffset: 0,
	offsetX: 0,
};

const OrePopoverConfigToken = new InjectionToken<OrePopoverConfig>('OrePopoverConfig');

export function provideOrePopoverConfig(config: Partial<OrePopoverConfig>): ValueProvider {
	return { provide: OrePopoverConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectOrePopoverConfig(): OrePopoverConfig {
	return inject(OrePopoverConfigToken, { optional: true }) ?? defaultConfig;
}

export const BRN_POPOVER_OVERLAY_DEFAULT_OPTIONS: OreOverlayDefaultOptions = {
	...overlayDefaultOptions,
	autoFocus: true,
	closeOnOutsidePointerEvents: true,
	hasBackdrop: false,
	role: 'dialog',
	scrollStrategy: 'reposition',
};

const BRN_POPOVER_DEFAULT_OPTIONS = new InjectionToken<OreOverlayDefaultOptions>('ore-popover-default-options', {
	providedIn: 'root',
	factory: () => BRN_POPOVER_OVERLAY_DEFAULT_OPTIONS,
});

export function provideOrePopoverDefaultOptions(options: Partial<OreOverlayDefaultOptions>): ValueProvider {
	return {
		provide: BRN_POPOVER_DEFAULT_OPTIONS,
		useValue: { ...BRN_POPOVER_OVERLAY_DEFAULT_OPTIONS, ...options },
	};
}

export function injectOrePopoverDefaultOptions(): OreOverlayDefaultOptions {
	return inject(BRN_POPOVER_DEFAULT_OPTIONS, { optional: true }) ?? BRN_POPOVER_OVERLAY_DEFAULT_OPTIONS;
}
