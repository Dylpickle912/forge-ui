import { inject, InjectionToken, ValueProvider } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeServiceConfig {
	defaultMode: ThemeMode;
}

const defaultConfig: ThemeServiceConfig = {
	defaultMode: 'system',
};

const ThemeServiceConfigToken = new InjectionToken<ThemeServiceConfig>('ThemeServiceConfigToken');

export function provideThemeServiceConfig(config: Partial<ThemeServiceConfig>): ValueProvider {
	return {
		provide: ThemeServiceConfigToken,
		useValue: { ...defaultConfig, ...config },
	};
}

export function injectThemeServiceConfig(): ThemeServiceConfig {
	return inject(ThemeServiceConfigToken, { optional: true }) ?? defaultConfig;
}
