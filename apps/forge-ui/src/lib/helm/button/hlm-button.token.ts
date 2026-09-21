import type { ButtonVariants } from './directives/hlm-button';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface BrnButtonConfig {
	appearance: ButtonVariants['appearance'];
	color: ButtonVariants['color'];
	size: ButtonVariants['size'];
}

const defaultConfig: BrnButtonConfig = {
	appearance: 'flat',
	color: 'default',
	size: 'default',
};

const BrnButtonConfigToken = new InjectionToken<BrnButtonConfig>('BrnButtonConfig');

export function provideBrnButtonConfig(config: Partial<BrnButtonConfig>): ValueProvider {
	return {
		provide: BrnButtonConfigToken,
		useValue: { ...defaultConfig, ...config },
	};
}

export function injectBrnButtonConfig(): BrnButtonConfig {
	return inject(BrnButtonConfigToken, { optional: true }) ?? defaultConfig;
}
