import {
	booleanAttribute,
	Component,
	computed,
	Directive,
	DOCUMENT,
	ElementRef,
	inject,
	input, isDevMode,
	NgZone, numberAttribute, OnDestroy
} from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { HlmIcon } from '../../icons/components/hlm-icon';
import { HlmSidebarService } from '../services/hlm-sidebar.service';
import { injectHlmSidebarConfig } from '../hlm-sidebar.token';
import { BooleanInput } from '@angular/cdk/coercion';

const DRAG_THRESHOLD_PX = 3;
const COLLAPSE_MARGIN_PX = 48;

@Component({
	selector: 'hlm-sidebar-resize-handle',
	exportAs: 'hlmSidebarResizeHandle',
	host: {
		'attr.data-slot': 'sidebar-resize-handle',
		'attr.data-sidebar': 'resize-handle',
		'[class]': 'computedClass()',
		'[attr.data-resizing]': 'sidebarService.resizing() ? "" : null',
		'[attr.role]': 'active() ? "separator" : null',
		'[attr.aria-orientation]': 'active() ? "vertical" : null',
		'[attr.aria-valuemin]': 'active() ? round(sidebarService.minWidthPx()) : null',
		'[attr.aria-valuemax]': 'active() ? round(sidebarService.maxWidthPx()) : null',
		'[attr.aria-valuenow]': 'active() ? valueNow() : null',
		'[attr.aria-label]': 'active() ? ariaLabel() : null',
		'[attr.tabindex]': 'active() ? 0 : null',
		'(pointerdown)': 'onPointerDown($event)',
		'(keydown)': 'onKeyDown($event)',
		'(dblclick)': 'onDoubleClick($event)'
	},
	imports: [
		HlmIcon
	],
	template: `
		@if (withHandle()) {
			<div
				class="bg-pulsar-border-color-default z-10 flex h-4 w-3 items-center justify-center rounded-pulsar-default border border-pulsar-border-color-default">
				<hlm-icon name="drag" size="sm" />
			</div>
		}
	`
})
export class HlmSidebarResizeHandle implements OnDestroy {
	protected readonly sidebarService = inject(HlmSidebarService);
	private readonly _config = injectHlmSidebarConfig();
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _zone = inject(NgZone);
	private readonly _document = inject(DOCUMENT);
	private readonly _window = this._document.defaultView;

	private _endDrag: (() => void) | null = null;

	public readonly withHandle = input(false, { transform: booleanAttribute });
	public readonly keyboardStep = input<number, unknown>(8, { transform: numberAttribute });
	public readonly resetOnDoubleClick = input<boolean, BooleanInput>(true, {
		transform: booleanAttribute,
	});
	public readonly ariaLabel = input<string>('Resize Sidebar', { alias: 'aria-label' });

	protected readonly active = computed(() => this.sidebarService.resizeEnabled());

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'bg-pulsar-border-color-default absolute inset-y-0 z-20 flex w-px items-center justify-center',
		'after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2',
		'hover:cursor-ew-resize hover:bg-pulsar-primary focus-visible:bg-pulsar-primary focus-visible:outline-none data-[resizing]:bg-pulsar-primary',
		this.sidebarService.side() === 'left' ? '-right-px' : '-left-px',
		this.active() ? '' : 'hidden',
		this.userClass(),
	));

	constructor() {
		this.sidebarService.registerResizeHandle();

		if (isDevMode() && !this._config.sidebarWidthStorageKey) {
			console.warn('[Sidebar] The sidebar width will not persist. Set "sidebarStorageKey" in provideHlmSidebarConfig to enable persistence.');
		}
	}

	public ngOnDestroy(): void {
		this._endDrag?.();
		this._endDrag = null;
		this.setDragChrome(false);
		this.sidebarService.unregisterResizeHandle();
	}

	protected round(value: number): number {
		return Math.round(value);
	}

	protected valueNow(): number {
		return Math.round(this.sidebarService.effectiveWidthPx());
	}

	protected onPointerDown(event: PointerEvent): void {
		if (event.button !== 0 || !this.active() || this._endDrag || !this._window) return;

		const host = this._el.nativeElement;
		const basePx = this.measureWidthPx();
		const startX = event.clientX;
		const grow = this.sidebarService.side() === 'left' ? 1 : -1;
		const canCollapse = this.sidebarService.collapsible() !== 'none';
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
				this._zone.run(() => this.sidebarService.beginResize(basePx));
			}
			ev.preventDefault();

			const nextPx = basePx + dx * grow;
			const collapseBelow = this.sidebarService.minWidthPx() - COLLAPSE_MARGIN_PX;

			if (canCollapse && !collapsed && nextPx < collapseBelow) {
				collapsed = true;
				this._zone.run(() => this.sidebarService.setOpenDesktop(false));
				return;
			}

			if (collapsed) {
				if (nextPx <= collapseBelow) return;
				collapsed = false;
				this._zone.run(() => this.sidebarService.setOpenDesktop(true));
			}

			lastExpandedPx = nextPx;
			this.sidebarService.previewWidthPx(nextPx);
		};

		const finish = (commit: boolean): void => {
			this._endDrag?.();
			this._endDrag = null;
			if (!engaged) return;
			this.setDragChrome(false);
			this._zone.run(() => {
				if (commit) this.sidebarService.commitResize(lastExpandedPx);
				else this.sidebarService.cancelResize();
			});
		};

		const up = (): void => finish(true);
		const cancel = (): void => finish(false);
		const key = (ev: KeyboardEvent): void => {
			if (ev.key !== 'Escape') return;
			ev.preventDefault();
			if (collapsed) this._zone.run(() => this.sidebarService.setOpenDesktop(true));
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

		const grow = this.sidebarService.side() === 'left' ? 1 : -1;
		const step = (event.shiftKey ? 4 : 1) * this.keyboardStep();
		const base = this.sidebarService.effectiveWidthPx();

		switch (event.key) {
			case 'ArrowLeft':
				this.sidebarService.setWidthPx(base - step * grow);
				break;
			case 'ArrowRight':
				this.sidebarService.setWidthPx(base + step * grow);
				break;
			case 'Home':
				this.sidebarService.setWidthPx(this.sidebarService.minWidthPx());
				break;
			case 'End':
				this.sidebarService.setWidthPx(this.sidebarService.maxWidthPx());
				break;
			default:
				return;
		}

		event.preventDefault();
		event.stopPropagation();
	}

	protected onDoubleClick(event: MouseEvent): void {
		if (!this.active() || !this.resetOnDoubleClick()) return;
		event.preventDefault();
		this.sidebarService.resetWidth();
	}

	private measureWidthPx(): number {
		const container = this._el.nativeElement.closest('hlm-sidebar')?.querySelector('[data-slot="sidebar-container"]') as HTMLElement | null;
		const measured = container?.getBoundingClientRect().width ?? 0;
		if (measured > 0) return measured;
		return this.sidebarService.widthPx() ?? this.sidebarService.minWidthPx();
	}

	private setDragChrome(on: boolean): void {
		const body = this._document.body;
		body.style.cursor = on ? 'col-resize' : '';
		body.style.userSelect = on ? 'none' : '';
	}
}
