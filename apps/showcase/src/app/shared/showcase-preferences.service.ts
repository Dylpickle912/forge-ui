import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { ForgeThemeService } from '@forge-ui';

export interface AccentSwatch {
	name: string;
	hex: string;
}

/** The accent palette offered in the header, matching the design's swatch row. */
export const ACCENTS: AccentSwatch[] = [
	{ name: 'Pulsar indigo', hex: '#615fff' },
	{ name: 'Kiln green', hex: '#1b855e' },
	{ name: 'Ember', hex: '#e0206e' },
	{ name: 'Arc blue', hex: '#3871dc' },
];

const ACCENT_KEY = 'showcase-accent';
const DIR_KEY = 'showcase-dir';

function read(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

function write(key: string, value: string): void {
	try {
		localStorage.setItem(key, value);
	} catch {
		/* storage unavailable — preference is simply not persisted */
	}
}

/** Mixes a hex colour toward white, used for the on-dark accent text token. */
function lighten(hex: string, amount = 0.35): string {
	const n = Number.parseInt(hex.slice(1), 16);
	const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
	return `#${channels.map((c) => Math.round(c + (255 - c) * amount).toString(16).padStart(2, '0')).join('')}`;
}

function rgba(hex: string, alpha: number): string {
	const n = Number.parseInt(hex.slice(1), 16);
	return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/**
 * Showcase-only chrome state: the accent the Pulsar primary tokens are re-pointed at,
 * and the writing direction. Neither belongs in the library — this is the demo harness.
 */
@Injectable({ providedIn: 'root' })
export class ShowcasePreferences {
	private readonly document = inject(DOCUMENT);
	private readonly theme = inject(ForgeThemeService);

	public readonly accent = signal(read(ACCENT_KEY) ?? ACCENTS[0].hex);
	public readonly direction = signal<'ltr' | 'rtl'>(read(DIR_KEY) === 'rtl' ? 'rtl' : 'ltr');
	public readonly isRtl = computed(() => this.direction() === 'rtl');

	constructor() {
		// Re-runs on theme change too: the accent *text* token is lightened on dark surfaces.
		effect(() => this.applyAccent(this.accent(), this.theme.mode() === 'dark'));
		effect(() => this.applyDirection(this.direction()));
	}

	public setAccent(hex: string): void {
		this.accent.set(hex);
		write(ACCENT_KEY, hex);
	}

	public toggleDirection(): void {
		const next = this.direction() === 'rtl' ? 'ltr' : 'rtl';
		this.direction.set(next);
		write(DIR_KEY, next);
	}

	/** Re-points the `--theme-pulsar-primary-*` token family, so every component follows. */
	private applyAccent(hex: string, isDark: boolean): void {
		const root = this.document.documentElement;
		root.style.setProperty('--theme-pulsar-primary', hex);
		root.style.setProperty('--theme-pulsar-primary-background', hex);
		root.style.setProperty('--theme-pulsar-primary-background-hover', rgba(hex, 0.9));
		root.style.setProperty('--theme-pulsar-primary-background-transparent', rgba(hex, 0.1));
		root.style.setProperty('--theme-pulsar-primary-background-transparent-hover', rgba(hex, 0.15));
		root.style.setProperty('--theme-pulsar-primary-text', isDark ? lighten(hex) : hex);
	}

	private applyDirection(direction: 'ltr' | 'rtl'): void {
		this.document.documentElement.setAttribute('dir', direction);
	}
}
