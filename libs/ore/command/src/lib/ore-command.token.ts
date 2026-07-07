import { type ExistingProvider, inject, InjectionToken, type Type, type ValueProvider } from '@angular/core';
import type { OreCommand } from './ore-command';

export const OreCommandToken = new InjectionToken<OreCommand>('OreCommandToken');

export function provideOreCommand(command: Type<OreCommand>): ExistingProvider {
	return { provide: OreCommandToken, useExisting: command };
}

export function injectOreCommand(): OreCommand {
	return inject(OreCommandToken);
}

// config
export type CommandFilter = (value: string, search: string) => boolean;

export interface OreCommandConfig {
	filter: CommandFilter;
}

const defaultConfig: OreCommandConfig = {
	filter: (value: string, search: string) => value.toLowerCase().includes(search.toLowerCase()),
};

const OreCommandConfigToken = new InjectionToken<OreCommandConfig>('OreCommandConfig');

export function provideOreCommandConfig(config: Partial<OreCommandConfig>): ValueProvider {
	return { provide: OreCommandConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectOreCommandConfig(): OreCommandConfig {
	return inject(OreCommandConfigToken, { optional: true }) ?? defaultConfig;
}
