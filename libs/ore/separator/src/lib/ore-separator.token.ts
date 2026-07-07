// ore-separator.token.ts
import { InjectionToken, type ValueProvider, inject } from '@angular/core';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface OreSeparatorConfig {
	orientation: SeparatorOrientation;
}

const defaultConfig: OreSeparatorConfig = {
	orientation: 'horizontal',
};

const OreSeparatorConfigToken = new InjectionToken<OreSeparatorConfig>('OreSeparatorConfig');

export function provideOreSeparatorConfig(config: Partial<OreSeparatorConfig>): ValueProvider {
	return { provide: OreSeparatorConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectOreSeparatorConfig(): OreSeparatorConfig {
	return inject(OreSeparatorConfigToken, { optional: true }) ?? defaultConfig;
}
