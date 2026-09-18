import type { ButtonVariants } from './directives/hlm-button';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface CorButtonConfig {
	appearance: ButtonVariants['appearance'];
	color: ButtonVariants['color'];
	size: ButtonVariants['size'];
}

const defaultConfig: CorButtonConfig = {
	appearance: 'flat',
	color: 'default',
	size: 'default',
};

const CorButtonConfigToken = new InjectionToken<CorButtonConfig>('CorButtonConfig');

export function provideCorButtonConfig(config: Partial<CorButtonConfig>): ValueProvider {
	return {
		provide: CorButtonConfigToken,
		useValue: { ...defaultConfig, ...config },
	};
}

export function injectCorButtonConfig(): CorButtonConfig {
	return inject(CorButtonConfigToken, { optional: true }) ?? defaultConfig;
}
