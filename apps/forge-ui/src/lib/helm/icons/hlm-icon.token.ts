import { inject, InjectionToken, ValueProvider } from '@angular/core';
import type { IconSize } from './components/hlm-icon';

export interface HlmIconConfig {
	size: IconSize;
}

const defaultConfig: HlmIconConfig = {
	size: 'md',
}

const HlmIconConfigToken = new InjectionToken<HlmIconConfig>('HlmIconConfig');

export function provideHlmIconConfig(config: Partial<HlmIconConfig>): ValueProvider {
	return {
		provide: HlmIconConfigToken,
		useValue: { ...defaultConfig, ...config },
	};
}

export function injectHlmIconConfig(): HlmIconConfig {
	return inject(HlmIconConfigToken, { optional: true }) ?? defaultConfig;
}
