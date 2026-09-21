import { TooltipTouchGestures } from './types/tooltip-touch-gestures.type';
import { TooltipPosition } from './types/tooltip-position.type';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface BrnTooltipOptions {
	showDelay: number;
	hideDelay: number;
	touchendHideDelay: number;
	exitAnimationDuration: number;
	touchGestures?: TooltipTouchGestures;
	position?: TooltipPosition;
	positionAtOrigin?: boolean;
	disableTooltipInteractivity?: boolean;
	tooltipContentClasses?: string;
}

export const defaultOptions: BrnTooltipOptions = {
	showDelay: 0,
	hideDelay: 0,
	exitAnimationDuration: 0,
	touchendHideDelay: 1500,
};

const BRN_TOOLTIP_DEFAULT_OPTIONS = new InjectionToken<BrnTooltipOptions>('brn-tooltip-default-options', {
	providedIn: 'root',
	factory: () => defaultOptions,
});

export function provideBrnTooltipDefaultOptions(options: Partial<BrnTooltipOptions>): ValueProvider {
	return {
		provide: BRN_TOOLTIP_DEFAULT_OPTIONS,
		useValue: { ...defaultOptions, ...options },
	};
}

export function injectBrnTooltipDefaultOptions(): BrnTooltipOptions {
	return inject(BRN_TOOLTIP_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions;
}
