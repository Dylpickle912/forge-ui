import { v4 } from 'uuid';
import { inject, InjectionToken, ValueProvider } from '@angular/core';

export interface HlmSidebarConfig {
	sidebarWidth: string;
	sidebarWidthMobile: string;
	sidebarWidthIcon: string;
	sidebarMinWidth: string;
	sidebarMaxWidth: string;
	sidebarStorageKey: string;
	sidebarWidthStorageKey?: string;
	sidebarKeyboardShortcut: string;
	mobileBreakpoint: string;
	overlayDistanceFromTop: string;
	overlayDistanceFromBottom: string;
	overlayHasBackdrop: boolean;
}

const defaultConfig: HlmSidebarConfig = {
	sidebarWidth: '16rem',
	sidebarWidthMobile: '18rem',
	sidebarWidthIcon: '3rem',
	sidebarMinWidth: '12rem',
	sidebarMaxWidth: '32rem',
	sidebarStorageKey: v4(),
	sidebarKeyboardShortcut: 'b',
	mobileBreakpoint: '768px',
	overlayDistanceFromTop: '0px',
	overlayDistanceFromBottom: '0px',
	overlayHasBackdrop: true
};

function getStorageKey(config: Partial<HlmSidebarConfig>): string {
	return config.sidebarStorageKey ?? v4();
}

const HlmSidebarConfigToken = new InjectionToken<HlmSidebarConfig>('HlmSidebarConfig');

export function provideHlmSidebarConfig(config: Partial<HlmSidebarConfig>): ValueProvider {
	const storageKey = getStorageKey(config);
	const hasExplicitKey = Boolean(config.sidebarStorageKey);
	const finalConfig: HlmSidebarConfig = {
		...defaultConfig,
		...config,
		sidebarStorageKey: storageKey,
		sidebarWidthStorageKey: config.sidebarWidthStorageKey ?? (hasExplicitKey ? `${storageKey}:width` : undefined),
	};

	return {
		provide: HlmSidebarConfigToken,
		useValue: finalConfig
	};
}

export function injectHlmSidebarConfig(): HlmSidebarConfig {
	return inject(HlmSidebarConfigToken, { optional: true }) ?? defaultConfig;
}
