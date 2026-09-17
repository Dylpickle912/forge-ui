import { inject, Injectable, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { injectThemeServiceConfig, ThemeMode } from './theme.service.token';
import { BehaviorSubject } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

type Mode = 'light' | 'dark';
const THEME_KEY = 'app-forge-theme-mode';

@Injectable({
	providedIn: 'root'
})
export class ForgeThemeService implements OnDestroy {
	private readonly platformId = inject(PLATFORM_ID);
	private readonly isBrowser = isPlatformBrowser(this.platformId);
	private readonly _config = injectThemeServiceConfig();

	private readonly _themeMode$ = new BehaviorSubject<ThemeMode>(this.initialThemeMode);
	public readonly themeMode$ = this._themeMode$.asObservable();
	public readonly themeMode = toSignal(this.themeMode$, { initialValue: this._themeMode$.value });

	private readonly _mode$ = new BehaviorSubject<Mode>(this.resolveTheme(this._themeMode$.value));
	public readonly mode$ = this._mode$.asObservable();
	public readonly mode = toSignal(this.mode$, { initialValue: this._mode$.value });

	private mediaQueryList: MediaQueryList | null = null;
	private mediaQueryHandler: ((e: MediaQueryListEvent) => void) | null = null;

	constructor() {
		if (this.isBrowser) {
			this.applyMode(this._mode$.value);
			this.listenToSystemThemeModeChanges();
		}
	}

	public ngOnDestroy(): void {
		if (this.mediaQueryList && this.mediaQueryHandler) {
			this.mediaQueryList.removeEventListener('change', this.mediaQueryHandler);
		}
	}

	private get initialThemeMode(): ThemeMode {
		if (!this.isBrowser) return this._config.defaultMode;

		try {
			const stored = localStorage.getItem(THEME_KEY) as ThemeMode | null;
			if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
		} catch (e) {
			console.warn('Failed to read theme from localStorage:', e);
		}

		return this._config.defaultMode;
	}

	private get systemTheme(): Mode {
		if (!this.isBrowser) return 'light';
		return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	private resolveTheme(mode: ThemeMode): Mode {
		return mode === 'system' ? this.systemTheme : mode;
	}

	private listenToSystemThemeModeChanges(): void {
		if (!this.isBrowser) return;

		try {
			this.mediaQueryList = window.matchMedia('(prefers-color-scheme: dark)');

			this.mediaQueryHandler = (e: MediaQueryListEvent) => {
				if (this.themeMode() !== 'system') return;
				const newTheme: Mode = e.matches ? 'dark' : 'light';
				this._mode$.next(newTheme);
				this.applyMode(newTheme);
			};

			this.mediaQueryList?.addEventListener('change', this.mediaQueryHandler);
		} catch (e) {
			console.warn('Failed to setup system theme listener:', e);
		}
	}

	public setThemeMode(mode: ThemeMode): void {
		if (mode !== 'light' && mode !== 'dark' && mode !== 'system') {
			console.warn(`Invalid theme mode: ${mode}`);
			return;
		}

		this._themeMode$.next(mode);
		const resolvedMode = this.resolveTheme(mode);
		this._mode$.next(resolvedMode);
		this.applyMode(resolvedMode);

		if (!this.isBrowser) return;
		try {
			localStorage.setItem(THEME_KEY, mode);
		} catch (e) {
			console.warn('Failed to save theme to localStorage:', e);
		}
	}

	public toggleMode(): void {
		const currentMode = this._themeMode$.value;

		if (currentMode === 'system') {
			const newMode: Mode = this._themeMode$.value === 'light' ? 'dark' : 'light';
			this.setThemeMode(newMode);
		} else {
			const newMode: Mode = currentMode === 'light' ? 'dark' : 'light';
			this.setThemeMode(newMode);
		}
	}

	private applyMode(mode: Mode): void{
		if (!this.isBrowser) return;

		try {
			const htmlElement = document.documentElement;

			if (mode === 'dark') {
				htmlElement.classList.add('dark');
				htmlElement.setAttribute('data-theme-mode', 'dark');
			} else {
				htmlElement.classList.remove('dark');
				htmlElement.setAttribute('data-theme-mode', 'light');
			}
		} catch (e) {
			console.warn('Failed to apply theme mode:', e);
		}
	}
}
