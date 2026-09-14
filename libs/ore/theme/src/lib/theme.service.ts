import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import {
	DEFAULT_FORGE_THEME,
	type ForgeTheme,
	type ForgeThemeMode,
	type ForgeThemeTokens,
	tokenToCssVar,
} from './forge-theme';

/**
 * Runtime theming for Forge UI.
 *
 * Register any number of themes (each matching the {@link ForgeThemeTokens} schema), then activate
 * one by name. Applying a theme writes its tokens as CSS custom properties onto the document root and
 * toggles the `.dark` class for the active mode — the same variables the shipped `theme.css` defines,
 * so registered themes and the stylesheet are interchangeable.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
	private readonly _document = inject(DOCUMENT);

	private readonly _themes = new Map<string, ForgeTheme>([[DEFAULT_FORGE_THEME.name, DEFAULT_FORGE_THEME]]);

	private readonly _activeTheme = signal<string>(DEFAULT_FORGE_THEME.name);
	private readonly _mode = signal<ForgeThemeMode>('light');

	/** The name of the currently active theme. */
	public readonly activeTheme = this._activeTheme.asReadonly();

	/** The currently active mode (`light` | `dark`). */
	public readonly mode = this._mode.asReadonly();

	/** All registered theme names. */
	public readonly themes = computed(() => [...this._themes.keys()]);

	/** Register (or replace) a theme. If it is the active theme, the change is applied immediately. */
	public registerTheme(theme: ForgeTheme): void {
		this._themes.set(theme.name, theme);
		if (theme.name === this._activeTheme()) {
			this._apply();
		}
	}

	/** Look up a registered theme by name. */
	public getTheme(name: string): ForgeTheme | undefined {
		return this._themes.get(name);
	}

	/** Activate a registered theme (optionally switching mode in the same call). */
	public setTheme(name: string, mode?: ForgeThemeMode): void {
		if (!this._themes.has(name)) {
			throw new Error(`Forge ThemeService: no theme registered with name "${name}".`);
		}
		this._activeTheme.set(name);
		if (mode) this._mode.set(mode);
		this._apply();
	}

	/** Switch mode without changing the active theme. */
	public setMode(mode: ForgeThemeMode): void {
		this._mode.set(mode);
		this._apply();
	}

	/** Toggle between light and dark. */
	public toggle(): void {
		this.setMode(this._mode() === 'light' ? 'dark' : 'light');
	}

	private _apply(): void {
		const theme = this._themes.get(this._activeTheme());
		if (!theme) return;

		const mode = this._mode();
		const tokens = mode === 'dark' ? theme.dark : theme.light;
		const root = this._document.documentElement;

		for (const key of Object.keys(tokens) as (keyof ForgeThemeTokens)[]) {
			root.style.setProperty(`--${tokenToCssVar(key)}`, tokens[key]);
		}

		root.classList.toggle('dark', mode === 'dark');
	}
}
