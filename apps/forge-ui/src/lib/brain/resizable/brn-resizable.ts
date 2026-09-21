import {
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	model,
	numberAttribute,
	OnDestroy,
	output,
	signal,
} from '@angular/core';
import { NumberInput } from '@angular/cdk/coercion';

/**
 * Headless resizable split: two panels with a handle between them.
 *
 * The size is held as a percentage of the container rather than in pixels, so the split
 * survives the window being resized. Pixels would mean the first panel keeping its width while
 * the second absorbs every change, which is almost never what anyone wants from a split view.
 */
@Directive({
	selector: '[brnResizable]',
	exportAs: 'brnResizable',
	host: {
		'[attr.data-orientation]': 'orientation()',
	},
})
export class BrnResizable implements OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
	/** The first panel's size, as a percentage of the container. */
	public readonly size = model(50);
	public readonly min = input<number, NumberInput>(10, { transform: numberAttribute });
	public readonly max = input<number, NumberInput>(90, { transform: numberAttribute });
	/** How far one arrow-key press moves the handle, in percentage points. */
	public readonly keyboardStep = input<number, NumberInput>(2, { transform: numberAttribute });

	public readonly resized = output<number>();

	private readonly _dragging = signal(false);
	public readonly dragging = this._dragging.asReadonly();

	public readonly isHorizontal = computed(() => this.orientation() === 'horizontal');

	private _pointerId: number | undefined;
	private _moveHandler: ((event: PointerEvent) => void) | undefined;
	private _upHandler: (() => void) | undefined;

	public ngOnDestroy(): void {
		this._unbind();
	}

	public setSize(next: number): void {
		const clamped = Math.min(Math.max(next, this.min()), this.max());
		if (clamped === this.size()) return;

		this.size.set(clamped);
		this.resized.emit(clamped);
	}

	public nudge(direction: -1 | 1): void {
		this.setSize(this.size() + this.keyboardStep() * direction);
	}

	/**
	 * Listeners go on the window, not the handle.
	 *
	 * A drag that only listens on the handle stops the moment the pointer outruns it — which
	 * it will, because the handle is a few pixels wide and pointers move faster than layout.
	 * Pointer capture keeps the events coming to us even over an iframe or a text selection.
	 */
	public startDrag(event: PointerEvent, handle: HTMLElement): void {
		event.preventDefault();

		// Listeners first, so the drag is functional before anything that can fail. Capture is
		// an optimisation on top; setPointerCapture throws NotFoundError if the pointer is no
		// longer active — a fast click, or another handler having already released it. Doing
		// it before binding left the component flagged as dragging with nothing listening,
		// which is a state it could never leave.
		this._moveHandler = (move: PointerEvent) => this._onMove(move);
		this._upHandler = () => this._endDrag(handle);

		window.addEventListener('pointermove', this._moveHandler);
		window.addEventListener('pointerup', this._upHandler);
		window.addEventListener('pointercancel', this._upHandler);

		try {
			handle.setPointerCapture(event.pointerId);
			this._pointerId = event.pointerId;
		} catch {
			// Without capture the window listeners still track the drag; only the guarantee of
			// receiving events over an iframe is lost.
			this._pointerId = undefined;
		}

		this._dragging.set(true);
	}

	private _onMove(event: PointerEvent): void {
		const rect = this._el.nativeElement.getBoundingClientRect();
		const total = this.isHorizontal() ? rect.width : rect.height;
		if (total <= 0) return;

		const offset = this.isHorizontal() ? event.clientX - rect.left : event.clientY - rect.top;
		this.setSize((offset / total) * 100);
	}

	private _endDrag(handle: HTMLElement): void {
		this._dragging.set(false);

		try {
			if (this._pointerId !== undefined && handle.hasPointerCapture(this._pointerId)) {
				handle.releasePointerCapture(this._pointerId);
			}
		} catch {
			// The pointer may already be gone; releasing it is housekeeping, not correctness.
		}

		this._pointerId = undefined;
		this._unbind();
	}

	private _unbind(): void {
		if (this._moveHandler) window.removeEventListener('pointermove', this._moveHandler);
		if (this._upHandler) {
			window.removeEventListener('pointerup', this._upHandler);
			window.removeEventListener('pointercancel', this._upHandler);
		}
		this._moveHandler = undefined;
		this._upHandler = undefined;
	}
}

/**
 * The draggable divider.
 *
 * `role="separator"` with `aria-valuenow` — the ARIA pattern for a window splitter. It is
 * focusable and answers to the arrow keys, because a divider that can only be dragged is one
 * that cannot be used without a pointer, and Home and End send it to its limits.
 */
@Directive({
	selector: '[brnResizableHandle]',
	exportAs: 'brnResizableHandle',
	host: {
		role: 'separator',
		tabindex: '0',
		'[attr.aria-orientation]': 'resizable.isHorizontal() ? "vertical" : "horizontal"',
		'[attr.aria-valuenow]': 'Math.round(resizable.size())',
		'[attr.aria-valuemin]': 'resizable.min()',
		'[attr.aria-valuemax]': 'resizable.max()',
		'[attr.data-dragging]': 'resizable.dragging() || null',
		'(pointerdown)': 'onPointerDown($event)',
		'(keydown.arrowleft)': 'onKey($event, -1, "horizontal")',
		'(keydown.arrowright)': 'onKey($event, 1, "horizontal")',
		'(keydown.arrowup)': 'onKey($event, -1, "vertical")',
		'(keydown.arrowdown)': 'onKey($event, 1, "vertical")',
		'(keydown.home)': 'onEdge($event, "min")',
		'(keydown.end)': 'onEdge($event, "max")',
	},
})
export class BrnResizableHandle {
	protected readonly resizable = inject(BrnResizable);
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

	/** Exposed for the template's aria-valuenow rounding. */
	protected readonly Math = Math;

	protected onPointerDown(event: PointerEvent): void {
		this.resizable.startDrag(event, this._el.nativeElement);
	}

	protected onKey(event: Event, direction: -1 | 1, axis: 'horizontal' | 'vertical'): void {
		// A horizontal split moves left and right; a vertical one up and down. Binding all four
		// would swallow the arrows the page needs for scrolling.
		if (this.resizable.orientation() !== axis) return;

		event.preventDefault();
		this.resizable.nudge(direction);
	}

	protected onEdge(event: Event, edge: 'min' | 'max'): void {
		event.preventDefault();
		this.resizable.setSize(edge === 'min' ? this.resizable.min() : this.resizable.max());
	}
}
