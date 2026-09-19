import { TooltipTouchGestures } from './types/tooltip-touch-gestures.type';
import { TooltipPosition } from './types/tooltip-position.type';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface CorTooltipOptions {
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

export const defaultOptions: CorTooltipOptions = {
	showDelay: 0,
	hideDelay: 0,
	exitAnimationDuration: 0,
	touchendHideDelay: 1500,
};

const COR_TOOLTIP_DEFAULT_OPTIONS = new InjectionToken<CorTooltipOptions>('cor-tooltip-default-options', {
	providedIn: 'root',
	factory: () => defaultOptions,
});

export function provideCorTooltipDefaultOptions(options: Partial<CorTooltipOptions>): ValueProvider {
	return {
		provide: COR_TOOLTIP_DEFAULT_OPTIONS,
		useValue: { ...defaultOptions, ...options },
	};
}

export function injectCorTooltipDefaultOptions(): CorTooltipOptions {
	return inject(COR_TOOLTIP_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions;
}
