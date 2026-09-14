/**
 * The complete Forge UI design-token schema.
 *
 * Every key maps 1:1 to a CSS custom property consumed by the styled (`frg`) components and defined
 * in `@forge-ui/theme.css`. The property name is the camelCase key converted to kebab-case and
 * prefixed with `--` (e.g. `primaryForeground` -> `--primary-foreground`). A theme supplies a full
 * set of these for light and for dark.
 */
export interface ForgeThemeTokens {
	radius: string;
	fontSans: string;
	fontMono: string;

	background: string;
	foreground: string;

	card: string;
	cardForeground: string;

	popover: string;
	popoverForeground: string;

	primary: string;
	primaryForeground: string;

	secondary: string;
	secondaryForeground: string;

	muted: string;
	mutedForeground: string;

	accent: string;
	accentForeground: string;

	destructive: string;
	destructiveForeground: string;

	success: string;
	successForeground: string;

	warning: string;
	warningForeground: string;

	info: string;
	infoForeground: string;

	border: string;
	input: string;
	ring: string;

	sidebar: string;
	sidebarForeground: string;
	sidebarPrimary: string;
	sidebarPrimaryForeground: string;
	sidebarAccent: string;
	sidebarAccentForeground: string;
	sidebarBorder: string;
	sidebarRing: string;
}

/** A registerable theme: a name plus a full token set for each mode. */
export interface ForgeTheme {
	name: string;
	light: ForgeThemeTokens;
	dark: ForgeThemeTokens;
}

export type ForgeThemeMode = 'light' | 'dark';

/** Convert a `ForgeThemeTokens` key to its CSS custom-property name (without the leading `--`). */
export function tokenToCssVar(key: keyof ForgeThemeTokens): string {
	return (key as string).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

/**
 * The default Forge theme — mirrors the values shipped in `@forge-ui/theme.css`, so it can be
 * registered with `ThemeService` / `provideForgeThemes` and applied at runtime without a stylesheet.
 */
export const DEFAULT_FORGE_THEME: ForgeTheme = {
	name: 'default',
	light: {
		radius: '0.625rem',
		fontSans:
			"ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
		fontMono: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
		background: 'oklch(1 0 0)',
		foreground: 'oklch(0.145 0 0)',
		card: 'oklch(1 0 0)',
		cardForeground: 'oklch(0.145 0 0)',
		popover: 'oklch(1 0 0)',
		popoverForeground: 'oklch(0.145 0 0)',
		primary: 'oklch(0.205 0 0)',
		primaryForeground: 'oklch(0.985 0 0)',
		secondary: 'oklch(0.97 0 0)',
		secondaryForeground: 'oklch(0.205 0 0)',
		muted: 'oklch(0.97 0 0)',
		mutedForeground: 'oklch(0.556 0 0)',
		accent: 'oklch(0.97 0 0)',
		accentForeground: 'oklch(0.205 0 0)',
		destructive: 'oklch(0.577 0.245 27.325)',
		destructiveForeground: 'oklch(0.985 0 0)',
		success: 'oklch(0.627 0.17 149.2)',
		successForeground: 'oklch(0.985 0 0)',
		warning: 'oklch(0.795 0.162 86.05)',
		warningForeground: 'oklch(0.269 0.032 79.4)',
		info: 'oklch(0.62 0.19 256.4)',
		infoForeground: 'oklch(0.985 0 0)',
		border: 'oklch(0.922 0 0)',
		input: 'oklch(0.922 0 0)',
		ring: 'oklch(0.708 0 0)',
		sidebar: 'oklch(0.985 0 0)',
		sidebarForeground: 'oklch(0.145 0 0)',
		sidebarPrimary: 'oklch(0.205 0 0)',
		sidebarPrimaryForeground: 'oklch(0.985 0 0)',
		sidebarAccent: 'oklch(0.97 0 0)',
		sidebarAccentForeground: 'oklch(0.205 0 0)',
		sidebarBorder: 'oklch(0.922 0 0)',
		sidebarRing: 'oklch(0.708 0 0)',
	},
	dark: {
		radius: '0.625rem',
		fontSans:
			"ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
		fontMono: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
		background: 'oklch(0.145 0 0)',
		foreground: 'oklch(0.985 0 0)',
		card: 'oklch(0.205 0 0)',
		cardForeground: 'oklch(0.985 0 0)',
		popover: 'oklch(0.205 0 0)',
		popoverForeground: 'oklch(0.985 0 0)',
		primary: 'oklch(0.922 0 0)',
		primaryForeground: 'oklch(0.205 0 0)',
		secondary: 'oklch(0.269 0 0)',
		secondaryForeground: 'oklch(0.985 0 0)',
		muted: 'oklch(0.269 0 0)',
		mutedForeground: 'oklch(0.708 0 0)',
		accent: 'oklch(0.269 0 0)',
		accentForeground: 'oklch(0.985 0 0)',
		destructive: 'oklch(0.704 0.191 22.216)',
		destructiveForeground: 'oklch(0.985 0 0)',
		success: 'oklch(0.696 0.153 150.4)',
		successForeground: 'oklch(0.205 0 0)',
		warning: 'oklch(0.828 0.159 84.2)',
		warningForeground: 'oklch(0.269 0.032 79.4)',
		info: 'oklch(0.707 0.152 256.4)',
		infoForeground: 'oklch(0.205 0 0)',
		border: 'oklch(1 0 0 / 10%)',
		input: 'oklch(1 0 0 / 15%)',
		ring: 'oklch(0.556 0 0)',
		sidebar: 'oklch(0.205 0 0)',
		sidebarForeground: 'oklch(0.985 0 0)',
		sidebarPrimary: 'oklch(0.488 0.243 264.376)',
		sidebarPrimaryForeground: 'oklch(0.985 0 0)',
		sidebarAccent: 'oklch(0.269 0 0)',
		sidebarAccentForeground: 'oklch(0.985 0 0)',
		sidebarBorder: 'oklch(1 0 0 / 10%)',
		sidebarRing: 'oklch(0.556 0 0)',
	},
};
