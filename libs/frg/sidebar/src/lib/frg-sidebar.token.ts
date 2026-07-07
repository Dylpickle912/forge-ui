import { inject, InjectionToken, type ValueProvider } from '@angular/core';

export interface FrgSidebarConfig {
	sidebarWidth: string;
	sidebarWidthMobile: string;
	sidebarWidthIcon: string;
	sidebarCookieName: string;
	sidebarCookieMaxAge: number;
	sidebarKeyboardShortcut: string;
	mobileBreakpoint: string;
	closeMobileSidebarOnMenuButtonClick: boolean;
}

const defaultConfig: FrgSidebarConfig = {
	sidebarWidth: '16rem',
	sidebarWidthMobile: '18rem',
	sidebarWidthIcon: '3rem',
	sidebarCookieName: 'sidebar_state',
	sidebarCookieMaxAge: 60 * 60 * 24 * 7, // 7 days in seconds
	sidebarKeyboardShortcut: 'b',
	mobileBreakpoint: '768px',
	closeMobileSidebarOnMenuButtonClick: false,
};

const FrgSidebarConfigToken = new InjectionToken<FrgSidebarConfig>('FrgSidebarConfig');

export function provideFrgSidebarConfig(config: Partial<FrgSidebarConfig>): ValueProvider {
	return { provide: FrgSidebarConfigToken, useValue: { ...defaultConfig, ...config } };
}

export function injectFrgSidebarConfig(): FrgSidebarConfig {
	return inject(FrgSidebarConfigToken, { optional: true }) ?? defaultConfig;
}
