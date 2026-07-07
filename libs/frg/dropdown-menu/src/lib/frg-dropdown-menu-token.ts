import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import { type MenuAlign, type MenuSide } from '@forge-ui/ore/core';

export interface FrgDropdownMenuConfig {
	align: MenuAlign;
	side: MenuSide;
}

const defaultConfig: FrgDropdownMenuConfig = {
	align: 'start',
	side: 'bottom',
};

const FrgDropdownMenuConfigToken = new InjectionToken<FrgDropdownMenuConfig>('FrgDropdownMenuConfig');

export function provideFrgDropdownMenuConfig(config: Partial<FrgDropdownMenuConfig>): ValueProvider {
	return { provide: FrgDropdownMenuConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgDropdownMenuConfig(): FrgDropdownMenuConfig {
	return inject(FrgDropdownMenuConfigToken, { optional: true }) ?? defaultConfig;
}
