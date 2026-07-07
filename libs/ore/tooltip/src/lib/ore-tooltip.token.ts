import { inject, InjectionToken, type ValueProvider } from '@angular/core';
import { type ClassValue } from 'clsx';
import { type OreTooltipPosition } from './ore-tooltip-position';

export interface OreTooltipOptions {
	/** Default delay when the tooltip is shown. */
	showDelay: number;
	/** Default delay when the tooltip is hidden. */
	hideDelay: number;
	/** Default position for tooltips. */
	position?: OreTooltipPosition;
	/** Additional classes for the SVG element in the tooltip arrow. */
	svgClasses: ClassValue;
	/** Additional classes for the tooltip arrow element based on position. */
	arrowClasses: (position: OreTooltipPosition) => ClassValue;
	/** Additional classes for the tooltip content element. */
	tooltipContentClasses: ClassValue;
}

export const defaultOptions: OreTooltipOptions = {
	showDelay: 150,
	hideDelay: 100,
	svgClasses: '',
	arrowClasses: () => '',
	tooltipContentClasses: '',
};

const BRN_TOOLTIP_DEFAULT_OPTIONS = new InjectionToken<OreTooltipOptions>('ore-tooltip-default-options', {
	providedIn: 'root',
	factory: () => defaultOptions,
});

export function provideOreTooltipDefaultOptions(options: Partial<OreTooltipOptions>): ValueProvider {
	return { provide: BRN_TOOLTIP_DEFAULT_OPTIONS, useValue: { ...defaultOptions, ...options } };
}

export function injectOreTooltipDefaultOptions(): OreTooltipOptions {
	return inject(BRN_TOOLTIP_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions;
}
