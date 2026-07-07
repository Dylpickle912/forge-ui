import { inject, InjectionToken, type ValueProvider } from '@angular/core';

export type FrgCardConfig = {
	size: 'sm' | 'default';
};

const defaultConfig: FrgCardConfig = {
	size: 'default',
};

const FrgCardConfigToken = new InjectionToken<FrgCardConfig>('FrgCardConfig');

export function provideFrgCardConfig(config: Partial<FrgCardConfig>): ValueProvider {
	return { provide: FrgCardConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgCardConfig(): FrgCardConfig {
	return inject(FrgCardConfigToken, { optional: true }) ?? defaultConfig;
}
