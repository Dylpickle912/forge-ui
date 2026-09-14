import { type EnvironmentProviders, inject, provideEnvironmentInitializer } from '@angular/core';
import type { ForgeTheme, ForgeThemeMode } from './forge-theme';
import { ThemeService } from './theme.service';

export interface ProvideForgeThemesOptions {
	/** Themes to register at bootstrap. */
	themes?: ForgeTheme[];
	/** The theme to activate at bootstrap (defaults to the first registered theme). */
	activeTheme?: string;
	/** The mode to start in (defaults to `light`). */
	mode?: ForgeThemeMode;
}

/**
 * Bootstrap the Forge theming system: register custom themes (each matching the `ForgeThemeTokens`
 * schema) and activate one. Add to an app's `providers` (or a route's) — the themes become injectable
 * via `ThemeService`.
 *
 * @example
 * provideForgeThemes({ themes: [oceanTheme, sunsetTheme], activeTheme: 'ocean' })
 */
export function provideForgeThemes(options: ProvideForgeThemesOptions = {}): EnvironmentProviders {
	return provideEnvironmentInitializer(() => {
		const service = inject(ThemeService);
		for (const theme of options.themes ?? []) {
			service.registerTheme(theme);
		}
		const active = options.activeTheme ?? options.themes?.[0]?.name;
		if (active) {
			service.setTheme(active, options.mode);
		} else if (options.mode) {
			service.setMode(options.mode);
		}
	});
}
