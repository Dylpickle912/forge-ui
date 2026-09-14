import { DEFAULT_FORGE_THEME, type ForgeTheme } from '@forge-ui/ore/theme';

/** A couple of extra themes to demonstrate `ThemeService.registerTheme` / `setTheme`. */

export const oceanTheme: ForgeTheme = {
	name: 'ocean',
	light: {
		...DEFAULT_FORGE_THEME.light,
		primary: 'oklch(0.55 0.13 232)',
		primaryForeground: 'oklch(0.98 0 0)',
		ring: 'oklch(0.55 0.13 232)',
		accent: 'oklch(0.93 0.03 232)',
		accentForeground: 'oklch(0.3 0.08 232)',
		sidebarPrimary: 'oklch(0.55 0.13 232)',
	},
	dark: {
		...DEFAULT_FORGE_THEME.dark,
		primary: 'oklch(0.7 0.13 232)',
		primaryForeground: 'oklch(0.2 0.05 232)',
		ring: 'oklch(0.7 0.13 232)',
		accent: 'oklch(0.32 0.06 232)',
		accentForeground: 'oklch(0.95 0.02 232)',
	},
};

export const sunsetTheme: ForgeTheme = {
	name: 'sunset',
	light: {
		...DEFAULT_FORGE_THEME.light,
		primary: 'oklch(0.63 0.19 31)',
		primaryForeground: 'oklch(0.99 0 0)',
		ring: 'oklch(0.63 0.19 31)',
		accent: 'oklch(0.94 0.04 55)',
		accentForeground: 'oklch(0.35 0.1 31)',
		sidebarPrimary: 'oklch(0.63 0.19 31)',
	},
	dark: {
		...DEFAULT_FORGE_THEME.dark,
		primary: 'oklch(0.72 0.18 40)',
		primaryForeground: 'oklch(0.2 0.05 40)',
		ring: 'oklch(0.72 0.18 40)',
		accent: 'oklch(0.34 0.08 40)',
		accentForeground: 'oklch(0.96 0.02 55)',
	},
};

export const showcaseThemes = [DEFAULT_FORGE_THEME, oceanTheme, sunsetTheme];
