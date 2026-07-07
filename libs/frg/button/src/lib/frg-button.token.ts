import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import type { ButtonVariants } from './frg-button';

export interface OreButtonConfig {
	variant: ButtonVariants['variant'];
	size: ButtonVariants['size'];
}

const defaultConfig: OreButtonConfig = {
	variant: 'default',
	size: 'default',
};

const OreButtonConfigToken = new InjectionToken<OreButtonConfig>('OreButtonConfig');

export function provideOreButtonConfig(config: Partial<OreButtonConfig>): ValueProvider {
	return { provide: OreButtonConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectOreButtonConfig(): OreButtonConfig {
	return inject(OreButtonConfigToken, { optional: true }) ?? defaultConfig;
}
