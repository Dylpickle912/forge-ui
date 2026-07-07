import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import { type MenuAlign, type MenuSide } from '@forge-ui/ore/core';

export interface FrgMenubarConfig {
	align: MenuAlign;
	side: MenuSide;
}

const defaultConfig: FrgMenubarConfig = {
	align: 'start',
	side: 'bottom',
};

const FrgMenubarConfigToken = new InjectionToken<FrgMenubarConfig>('FrgMenubarConfig');

export function provideFrgMenubarConfig(config: Partial<FrgMenubarConfig>): ValueProvider {
	return { provide: FrgMenubarConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgMenubarConfig(): FrgMenubarConfig {
	return inject(FrgMenubarConfigToken, { optional: true }) ?? defaultConfig;
}
