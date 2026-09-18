import {
	booleanAttribute,
	computed,
	Directive,
	DOCUMENT,
	ElementRef,
	inject,
	input,
	NgZone,
	numberAttribute, OnDestroy
} from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { HlmSidebarService } from '@forge-ui';
import { BooleanInput } from '@angular/cdk/coercion';

const DRAG_THRESHOLD_PX = 3;
const COLLAPSE_MARGIN_PX = 48;
const CLICK_SUPPRESS_MS = 50;

@Directive({
	selector: 'button[hlmSidebarRail]',
	host: {
		'attr.data-slot': 'sidebar-rail',
		'attr.data-sidebar': 'rail',
		'[attr.aria-label]': 'ariaLabel()',
		'[attr.tabindex]': 'active() ? 0 : -1',
		'[attr.role]': 'active() ? "separator" : null',
		'[attr.aria-orientation]': 'active() ? "vertical" : null',
		'[attr.aria-valuemin]': 'active() ? round(_sidebarService.minWidthPx()) : null',
		'[attr.aria-valuemax]': 'active() ? round(_sidebarService.maxWidthPx()) : null',
		'[attr.aria-valuenow]': 'active() ? valueNow() : null',
		'[attr.data-resizing]': '_sidebarService.resizing() ? "" : null',
		'[class]': 'computedClass()',
		'(pointerdown)': 'onPointerDown($event)',
		'(keydown)': 'onKeyDown($event)',
		'(dblclick)': 'onDoubleClick($event)',
		'(click)': 'onClick($event)',
	}
})
export class HlmSidebarRail implements OnDestroy {
	private readonly _sidebarService = inject(HlmSidebarService);
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _zone = inject(NgZone);
	private readonly _document = inject(DOCUMENT);
	private readonly _window = this._document.defaultView;

	private _endDrag: (() => void) | null = null;
	private _suppressClicksUntil = 0;
	private _openBeforeClick = true;

	public ariaLabel = input<string>('Toggle Sidebar', {
		alias: 'aria-label',
	});

	public keyboardStep = input<number, unknown>(8, { transform: numberAttribute });

	public readonly resetOnDoubleClick = input<boolean, BooleanInput>(true, {
		transform: booleanAttribute,
	});

	protected readonly active = computed(() => this._sidebarService.resizeEnabled());

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'hover:after;bg-pulsar-border-color-default absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex',
		'group-data-[side=left]:cursor-w-resize group-data-[side=right]:cursor-e-resize',
		'[[data-side=left]_&]:-right-4 [[data-side=right]_&]:left-0',
		'[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize',
		'[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
		'hover:group-data-[collapsible=offcanvas]:bg-pulsar-background-color-subtle group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full',
		'[[data-collapsible=offcanvas]_&]:translate-x-0',
		'[[data-side=left][data-collapsible=offcanvas]_&]:right-auto [[data-side=left][data-collapsible=offcanvas]_&]:left-(--sidebar-width)',
		'[[data-side=right][data-collapsible=offcanvas]_&]:left-auto [[data-side=right][data-collapsible=offcanvas]_&]:right-(--sidebar-width)',
		'touch-none [[data-resizing]_&]:transition-none!',
		'data-[resizing]:after:bg-core-inverse/5',
		'focus-visible:outline-pulsar-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-none',
		this.userClass(),
	));

	public ngOnDestroy(): void {
		this._endDrag?.();
		this._endDrag = null;
		this.setDragChrome(false);
	}

	protected round(value: number): number {
		return Math.round(value);
	}

	protected valueNow(): number {
		return Math.round(this._sidebarService.effectiveWidthPx());
	}

	protected onPointerDown(event: PointerEvent): void {
		if (event.button !== 0 || !this.active() || this._endDrag || !this._window) return;

		const host = this._el.nativeElement;
		const basePx = this.measureWidthPx();
		const startX = event.clientX;
		const grow = this._sidebarService.side() === 'left' ? 1 : -1;
		const canCollapse = this._sidebarService.collapsible() !== 'none';
		let engaged = false;
		let collapsed = false;
		let lastExpandedPx = basePx;

		const move = (ev: PointerEvent): void => {
			const dx = ev.clientX - startX;
			if (!engaged) {
				if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
				engaged = true;
				try {
					host.setPointerCapture(event.pointerId);
				} catch {
					return;
				}
				this.setDragChrome(true);
				this._zone.run(() => this._sidebarService.beginResize(basePx));
			}
			ev.preventDefault();

			const nextPx = basePx + dx * grow;
			const collapseBelow = this._sidebarService.minWidthPx() - COLLAPSE_MARGIN_PX;

			if (canCollapse && !collapsed && nextPx < collapseBelow) {
				collapsed = true;
				this._zone.run(() => this._sidebarService.setOpenDesktop(false));
				return;
			}

			if (collapsed) {
				if (nextPx <= collapsedBelow) return;
				collapsed = false;
				this._zone.run(() => this._sidebarService.setOpenDesktop(true));
			}

			lastExpandedPx = nextPx;
			this._sidebarService.previewWidthPx(nextPx);
		};

		const finish = (commit: boolean): void => {
			this._endDrag?.();
			this._endDrag = null;
			if (!engaged) return;
			this.setDragChrome(false);
			this._suppressClicksUntil = performance.now() + CLICK_SUPPRESS_MS;
			this._zone.run(() => {
				if (commit) this._sidebarService.commitResize(lastExpandedPx);
				else this._sidebarService.cancelResize();
			});
		};

		const up = (): void => finish(true);
		const cancel = (): void => finish(false);
		const key = (ev: KeyboardEvent): void => {
			if (ev.key !== 'Escape') return;
			ev.preventDefault();
			if (collapsed) this._zone.run(() => this._sidebarService.setOpenDesktop(true));
			cancel();
		};

		this._zone.runOutsideAngular(() => {
			this._window?.addEventListener('pointermove', move);
			this._window?.addEventListener('pointerup', up);
			this._window?.addEventListener('pointercancel', cancel);
			this._window?.addEventListener('keydown', key);
		});

		this._endDrag = () => {
			this._window?.removeEventListener('pointermove', move);
			this._window?.removeEventListener('pointerup', up);
			this._window?.removeEventListener('pointercancel', cancel);
			this._window?.removeEventListener('keydown', key);
		};
	}

	protected onKeyDown(event: KeyboardEvent): void {
		if (!this.active()) return;

		const grow = this._sidebarService.side() === 'left' ? 1 : -1;
		const step = (event.shiftKey ? 4 : 1) * this.keyboardStep();
		const base = this._sidebarService.effectiveWidthPx();

		switch (event.key) {
			case 'ArrowLeft':
				this._sidebarService.setWidthPx(base - step * grow);
				break;
			case 'ArrowRight':
				this._sidebarService.setWidthPx(base + step * grow);
				break;
			case 'Home':
				this._sidebarService.setWidthPx(this._sidebarService.minWidthPx());
				break;
			case 'End':
				this._sidebarService.setWidthPx(this._sidebarService.maxWidthPx());
				break;
			default:
				return;
		}

		event.preventDefault();
		event.stopPropagation();
	}

	protected onDoubleClick(event: MouseEvent): void {
		if (!this._active() || !this.resetOnDoubleClick()) return;
		event.preventDefault();
		this._sidebarService.setOpenDesktop(this._openBeforeClick);
		this._sidebarService.resetWidth();
	}

	protected onClick(event: MouseEvent): void {
		if (performance.now() < this._suppressClicksUntil) return;
		if (this.active() && this.resetOnDoubleClick() && event.detail > 1) return;
		this._openBeforeClick = this._sidebarService.open();
		this._sidebarService.toggleSidebar();
}

	private measureWidthPx(): number {
		const container = this._el.nativeElement.closest('hlm-sidebar')?.querySelector('[data-slot="sidebar-container"]') as HTMLElement | null;
		const measured = container?.getBoundingClientRect().width ?? 0;
		if (measured > 0) return measured;
		return this._sidebarService.widthPx() ?? this._sidebarService.minWidthPx();
	}

	private setDragChrome(on: boolean): void {
		const body = this._document.body;
		body.style.cursor = on ? 'col-resize' : '';
		body.style.userSelect = on ? 'none' : '';
	}
}
