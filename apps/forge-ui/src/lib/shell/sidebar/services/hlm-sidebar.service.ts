import { injectHlmSidebarConfig } from '../hlm-sidebar.token';
import { afterNextRender, computed, DestroyRef, DOCUMENT, inject, signal, untracked } from '@angular/core';
import { HlmSidebarStorageService } from './hlm-sidebar-storage.service';

export type SidebarVariant = 'sidebar' | 'floating' | 'inset' | 'overlay';
export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none';

const MIN_WIDTH_FALLBACK_PX = 192;
const MAX_WIDTH_FALLBACK_PX = 512;

export class HlmSidebarService {
	private readonly _config = injectHlmSidebarConfig();
	private readonly _document = inject(DOCUMENT);
	private readonly _window = this._document.defaultView;
	private readonly _storageService = inject(HlmSidebarStorageService);
	private readonly _destroyRef = inject(DestroyRef);

	private readonly _open = signal<boolean>(true);
	private readonly _openMobile = signal<boolean>(false);
	private readonly _isMobile = signal<boolean>(false);
	private readonly _variant = signal<SidebarVariant>('sidebar');
	private readonly _variantMobile = signal<SidebarVariant>('overlay');
	private readonly _widthPx = signal<number | null>(null);
	private readonly _minWidthPx = signal<number>(MIN_WIDTH_FALLBACK_PX);
	private readonly _maxWidthPx = signal<number>(MAX_WIDTH_FALLBACK_PX);
	private readonly _configWidthPx = signal<number>(MIN_WIDTH_FALLBACK_PX);
	private readonly _resizing = signal<boolean>(false);
	private readonly _resizeAllowed = signal<boolean>(false);
	private readonly _handleCount = signal<number>(0);
	private readonly _side = signal<'left' | 'right'>('left');
	private readonly _collapsible = signal<SidebarCollapsible>('offcanvas');

	private _mediaQuery: MediaQueryList | null = null;
	private _widthHost: HTMLElement | null = null;
	private _widthPxAtGestureStart: number | null = null;
	private _previewRaf: number | null = null;
	private _previewScheduled = false;
	private _pendingPreviewPx = Number.NaN;
	private _lastPreviewPx = Number.NaN;

	private _storageKey = this._config.sidebarStorageKey;

	public readonly open = computed(() => (this._isMobile() ? this._openMobile() : this._open()));
	public readonly isMobile = this._isMobile.asReadonly();
	public readonly variant = this._variant.asReadonly();
	public readonly variantMobile = this._variantMobile.asReadonly();

	public readonly state = computed<'expanded' | 'collapsed'>(() => (this._isMobile() ? (this._openMobile() ? 'expanded' : 'collapsed') : this._open() ? 'expanded' : 'collapsed'));

	public readonly widthPx = computed<number | null>(() => {
		const px = this._widthPx();
		if (px === null) return null;
		return Math.max(this._minWidthPx(), Math.min(this._maxWidthPx(), px));
	})

	public readonly effectiveWidthPx = computed<number>(() => this.widthPx() ?? this._configWidthPx());
	public readonly minWidthPx = this._minWidthPx.asReadonly();
	public readonly maxWidthPx = this._maxWidthPx.asReadonly();
	public readonly resizing = this._resizing.asReadonly();
	public readonly resizeEnabled = computed<boolean>(() => this._resizeAllowed() && this._handleCount() > 0);
	public readonly side = this._side.asReadonly();
	public readonly collapsible = this._collapsible.asReadonly();

	public readonly sidebarWidth = computed(() => {
		if (this.isMobile()) return this._config.sidebarWidthMobile;
		const px = this.widthPx();
		return px === null ? this._config.sidebarWidth : `${px}px`;
	});

	public readonly sidebarWidthIcon = computed(() => {
		if (this.isMobile())
	});

	constructor() {
		afterNextRender(() => {
			if (!this._window) return;

			const storedValue = this._storageService.get(this._storageKey);
			if (storedValue !== null) this._open.set(storedValue);

			const widthKey = this._config.sidebarWidthStorageKey;
			if (widthKey) {
				const storedWidth = this._storageService.getNumber(widthKey);
				if (storedWidth !== null) this._widthPx.set(storedWidth);
			}

			this._mediaQuery = this._window.matchMedia(`(max-width: ${this._config.mobileBreakpoint})`);
			this._isMobile.set(this._mediaQuery.matches);

			const mediaQueryHandler = (e: MediaQueryListEvent) => {
				this._isMobile.set(e.matches);
				if (!e.matches) this._openMobile.set(false);
			};
			this._mediaQuery.addEventListener('change', mediaQueryHandler);

			const keydownHandler = (event: KeyboardEvent) => {
				if (event.key === this._config.sidebarKeyboardShortcut && (event.ctrlKey || event.metaKey)) {
					event.preventDefault();
					this.toggleSidebar();
				}
			};
			this._window.addEventListener('keydown', keydownHandler);

			let resizeTimeout: number;
			const resizeHandler = () => {
				if (!this._window) return;

				if (resizeTimeout) this._window.clearTimeout(resizeTimeout);
				resizeTimeout = this._window.setTimeout(() => {
					if (this._mediaQuery) this._isMobile.set(this._mediaQuery.matches);
				}, 100);
				this._window.addEventListener('resize', resizeHandler);
			};

			this._destroyRef.onDestroy(() => {
				this._cancelPreviewFrame();
				if (!this._window) return;

				if (this._mediaQuery) this._mediaQuery.removeEventListener('change', mediaQueryHandler);
				this._window.removeEventListener('keydown', keydownHandler);
				this._window.removeEventListener('resize', resizeHandler);
				if (resizeTimeout) this._window.clearTimeout(resizeTimeout);
			});
		});
	}

	public setOpen(open: boolean): void {
		this._isMobile() ? this.setOpenMobile(open) : this.setOpenDesktop(open);
	}

	private setOpenDesktop(open: boolean): void {
		this._open.set(open);
		this._storageService.set(this._storageKey, open);
	}

	private setOpenMobile(open: boolean): void {
		if (this._isMobile()) this._openMobile.set(open);
	}

	public setVariant(variant: SidebarVariant): void {
		this._variant.set(variant);
		if (variant === 'overlay') this._open.set(false);
	}

	public setVariantMobile(variant: SidebarVariant): void {
		this._variantMobile.set(variant);
	}

	public toggleSidebar(): void {
		this._isMobile() ? this.setOpenMobile(!this._openMobile()) : this.setOpenDesktop(!this._open());
	}

	public registerWidthHost(el: HTMLElement): void {
		this._widthHost = el;
	}

	public setSide(side: 'left' | 'right'): void {
		this._side.set(side);
	}

	public setCollapsible(collapsible: SidebarCollapsible): void {
		this._collapsible.set(collapsible);
	}

	public setResizeAllowed(allowed: boolean): void {
		this._resizeAllowed.set(allowed);
		if (!allowed && untracked(this.resizing)) this.cancelResize();
	}

	public registerResizeHandle(): void {
		this._handleCount.update(count => count + 1);
	}

	public unregisterResizeHandle(): void {
		this._handleCount.update(count => Math.max(0, count - 1));
		if (untracked(this.resizeEnabled)) return;
		if (untracked(this._resizing)) this.cancelResize();
	}

	public setWidthBounds(minPx: number, maxPx: number): void {
		const min = Number.isFinite(minPx) ? minPx : MIN_WIDTH_FALLBACK_PX;
		const max = Number.isFinite(maxPx) ? maxPx : MAX_WIDTH_FALLBACK_PX;
		this._minWidthPx.set(min);
		this._maxWidthPx.set(max);
	}

	public setConfigWidthPx(px: number): void {
		if (Number.isFinite(px)) this._configWidthPx.set(px);
	}

	public clampWidthPx(px: number): number {
		return Math.max(untracked(this._minWidthPx), Math.min(untracked(this._maxWidthPx), px));
	}

	public beginResize(basePx: number): void {
		this._widthPxAtGestureStart = untracked(this._widthPx);
		this._lastPreviewPx = Number.NaN;
		this._resizing.set(true);
		this.previewWidthPx(basePx);
	}

	public previewWidthPx(px: number): void {
		if (!this._window || !this._widthHost) return;
		this._pendingPreviewPx = this.clampWidthPx(px);
		if (this._previewScheduled) return;
		this._previewScheduled = true;
		this._previewRaf = this._window.requestAnimationFrame(() => {
			this._previewScheduled = false;
			this._previewRaf = null;
			const next = this._pendingPreviewPx;
			if (Math.abs(next - this._lastPreviewPx) < 0.5) return;
			this._lastPreviewPx = next;
			this._widthHost?.style.setProperty('--sidebar-width', `${next}px`);
		});
	}

	public commitResize(px: number): void {
		this._cancelPreviewFrame();
		this._resizing.set(false);
		this._widthPxAtGestureStart = null;
		this.setWidthPx(px);
	}

	public cancelResize(): void {
		this._cancelPreviewFrame();
		this._resizing.set(false);
		this._widthPx.set(this._widthPxAtGestureStart);
		this._widthPxAtGestureStart = null;
		this._republishWidth();
	}

	public setWidthPx(px: number): void {
		const next = Math.round(this.clampWidthPx(px));
		this._widthPx.set(next);
		const key = this._config.sidebarWidthStorageKey;
		if (key) this._storageService.setNumber(key, next);
		this._republishWidth();
	}

	public resetWidth(): void {
		this._cancelPreviewFrame();
		this._widthPx.set(null);
		const key = this._config.sidebarWidthStorageKey;
		if (key) this._storageService.remove(key);
		this._republishWidth();
	}

	private _cancelPreviewFrame(): void {
		if (this._previewRaf !== null && this._window) this._window.cancelAnimationFrame(this._previewRaf);
		this._previewRaf = null;
		this._previewScheduled = false;
		this._lastPreviewPx = Number.NaN;
	}

	private _republishWidth(): void {
		this._widthHost?.style.setProperty('--sidebar-width', untracked(this.sidebarWidth));
	}
}
