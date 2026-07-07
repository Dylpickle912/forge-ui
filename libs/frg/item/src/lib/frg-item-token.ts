import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import type { ItemVariants } from './frg-item';
import type { ItemMediaVariants } from './frg-item-media';

export interface FrgItemConfig {
	variant: ItemVariants['variant'];
	size: ItemVariants['size'];
}

const defaultConfig: FrgItemConfig = {
	variant: 'default',
	size: 'default',
};

const FrgItemConfigToken = new InjectionToken<FrgItemConfig>('FrgItemConfig');

export function provideFrgItemConfig(config: Partial<FrgItemConfig>): ValueProvider {
	return { provide: FrgItemConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgItemConfig(): FrgItemConfig {
	return inject(FrgItemConfigToken, { optional: true }) ?? defaultConfig;
}

export interface FrgItemMediaConfig {
	variant: ItemMediaVariants['variant'];
}

const defaultMediaConfig: FrgItemMediaConfig = {
	variant: 'default',
};

const FrgItemMediaConfigToken = new InjectionToken<FrgItemMediaConfig>('FrgItemMediaConfig');

export function provideFrgItemMediaConfig(config: Partial<FrgItemMediaConfig>): ValueProvider {
	return { provide: FrgItemMediaConfigToken, useValue: { ...defaultMediaConfig, ...config } };
}

export function injectFrgItemMediaConfig(): FrgItemMediaConfig {
	return inject(FrgItemMediaConfigToken, { optional: true }) ?? defaultMediaConfig;
}
