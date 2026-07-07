import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import { type MenuAlign, type MenuSide } from '@forge-ui/ore/core';

export interface FrgContextMenuConfig {
	align: MenuAlign;
	side: MenuSide;
}

const defaultConfig: FrgContextMenuConfig = {
	align: 'start',
	side: 'bottom',
};

const FrgContextMenuConfigToken = new InjectionToken<FrgContextMenuConfig>('FrgContextMenuConfig');

export function provideFrgContextMenuConfig(config: Partial<FrgContextMenuConfig>): ValueProvider {
	return { provide: FrgContextMenuConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgContextMenuConfig(): FrgContextMenuConfig {
	return inject(FrgContextMenuConfigToken, { optional: true }) ?? defaultConfig;
}
