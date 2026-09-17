import { inject, Injectable, isDevMode, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
	providedIn: 'root'
})
export class HlmSidebarStorageService {
	private readonly _platformId = inject(PLATFORM_ID);

	private get isBrowser(): boolean {
		return isPlatformBrowser(this._platformId);
	}

	public getRaw(key: string): string | null {
		if (!this.isBrowser) return null;

		try {
			return localStorage.getItem(key);
		} catch (error) {
			if (isDevMode()) console.warn(`[Sidebar] Failed to read from localStorage:`, error);
			return undefined;
		}
	}

	public setRaw(key: string, value: string): void {
		if (!this.isBrowser) return;

		try {
			localStorage.setItem(key, value);
		} catch (error) {
			if (isDevMode()) console.warn(`[Sidebar] Failed to write to localStorage:`, error);
		}
	}

	public getNumber(key: string): number | null {
		const raw = this.getRaw(key);
		if (raw === null) return null;
		const parsed = Number.parseFloat(raw);
		return Number.isFinite(parsed) ? parsed : null;
	}

	public setNumber(key: string, value: number): void {
		this.setRaw(key, String(value));
	}

	public get(key: string): boolean | null {
		const value = this.getRaw(key);
		if (value === null) return null;
		return value === 'true';
	}

	public set(key: string, value: boolean): void {
		this.setRaw(key, String(value));
	}

	public remove(key: string): void {
		if (!this.isBrowser) return;

		try {
			localStorage.removeItem(key);
		} catch (error) {
			if (isDevMode()) console.warn(`[Sidebar] Failed to remove from localStorage:`, error);
		}
	}
}
