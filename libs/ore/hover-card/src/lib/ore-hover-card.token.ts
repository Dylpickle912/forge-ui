import { inject, InjectionToken, type ValueProvider } from '@angular/core';

export interface OreHoverCardDefaultOptions {
	showDelay: number;
	hideDelay: number;
	animationDelay: number;
	sideOffset: number;
	align: 'top' | 'bottom';
}

export const defaultOptions: OreHoverCardDefaultOptions = {
	showDelay: 300,
	hideDelay: 500,
	animationDelay: 100,
	sideOffset: 5,
	align: 'bottom',
};

const BRN_HOVER_CARD_DEFAULT_OPTIONS = new InjectionToken<OreHoverCardDefaultOptions>(
	'ore-hover-card-default-options',
	{
		providedIn: 'root',
		factory: () => defaultOptions,
	},
);

export function provideOreHoverCardDefaultOptions(options: Partial<OreHoverCardDefaultOptions>): ValueProvider {
	return { provide: BRN_HOVER_CARD_DEFAULT_OPTIONS, useValue: { ...defaultOptions, ...options } };
}

export function injectOreHoverCardDefaultOptions(): OreHoverCardDefaultOptions {
	return inject(BRN_HOVER_CARD_DEFAULT_OPTIONS, { optional: true }) ?? defaultOptions;
}
