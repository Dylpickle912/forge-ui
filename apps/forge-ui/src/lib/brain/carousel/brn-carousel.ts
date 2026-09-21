import {
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	OnDestroy,
	output,
	signal,
} from '@angular/core';

/**
 * Headless carousel.
 *
 * The track is a native scroller with CSS scroll snapping, not a transform-driven slider. That
 * means touch swiping, momentum, keyboard scrolling and find-in-page all work without being
 * reimplemented, and the buttons are a convenience on top rather than the only way through.
 *
 * It reads its position back from `scrollLeft` rather than counting clicks, so dragging the
 * track by hand keeps the buttons and any indicators honest.
 */
@Directive({
	selector: '[brnCarousel]',
	exportAs: 'brnCarousel',
	host: {
		role: 'group',
		'aria-roledescription': 'carousel',
		'(scroll)': 'onScroll()',
		'(keydown.arrowleft)': 'onArrow($event, -1)',
		'(keydown.arrowright)': 'onArrow($event, 1)',
	},
})
export class BrnCarousel implements OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

	/** How far one press moves: a whole viewport, or a single item. */
	public readonly step = input<'page' | 'item'>('item');

	public readonly indexChanged = output<number>();

	private readonly _scrollLeft = signal(0);
	private readonly _scrollWidth = signal(0);
	private readonly _clientWidth = signal(0);

	private _resizeObserver: ResizeObserver | undefined;

	constructor() {
		// Item widths change with the viewport, so the measurements have to be re-read rather
		// than captured once.
		if (typeof ResizeObserver !== 'undefined') {
			this._resizeObserver = new ResizeObserver(() => this.measure());
			this._resizeObserver.observe(this._el.nativeElement);
		}
		queueMicrotask(() => this.measure());
	}

	public ngOnDestroy(): void {
		this._resizeObserver?.disconnect();
	}

	public measure(): void {
		const el = this._el.nativeElement;
		this._scrollLeft.set(el.scrollLeft);
		this._scrollWidth.set(el.scrollWidth);
		this._clientWidth.set(el.clientWidth);
	}

	protected onScroll(): void {
		this.measure();
		this.indexChanged.emit(this.index());
	}

	/**
	 * A pixel of slack either side. Scroll positions are fractional after a snap, so an exact
	 * comparison leaves the button enabled at the end with nowhere left to go.
	 */
	public readonly canScrollPrevious = computed(() => this._scrollLeft() > 1);
	public readonly canScrollNext = computed(
		() => this._scrollLeft() + this._clientWidth() < this._scrollWidth() - 1,
	);

	/** Which item is nearest the start of the viewport, for indicators. */
	public readonly index = computed(() => {
		const width = this._itemWidth();
		if (width <= 0) return 0;

		const last = Math.max(this.count() - 1, 0);
		// The track stops scrolling once the last item is flush with the right edge, which is
		// short of that item reaching the left edge whenever the viewport holds more than one.
		// Rounding the scroll position there names an earlier item, and since the next button
		// is disabled at that point the final indicator could never be reached.
		if (this._scrollWidth() > this._clientWidth() + 1 && !this.canScrollNext()) return last;

		return Math.min(Math.round(this._scrollLeft() / width), last);
	});

	public readonly count = computed(() => {
		const width = this._itemWidth();
		if (width <= 0) return 0;
		return Math.round(this._scrollWidth() / width);
	});

	private _itemWidth(): number {
		const first = this._el.nativeElement.firstElementChild as HTMLElement | null;
		if (!first) return 0;

		const style = getComputedStyle(this._el.nativeElement);
		const gap = Number.parseFloat(style.columnGap || '0') || 0;
		return first.getBoundingClientRect().width + gap;
	}

	public scrollBy(direction: -1 | 1): void {
		const amount = this.step() === 'page' ? this._clientWidth() : this._itemWidth();
		this._el.nativeElement.scrollBy({ left: amount * direction, behavior: 'smooth' });
	}

	public scrollToIndex(index: number): void {
		const width = this._itemWidth();
		if (width <= 0) return;
		this._el.nativeElement.scrollTo({ left: width * index, behavior: 'smooth' });
	}

	protected onArrow(event: Event, direction: -1 | 1): void {
		event.preventDefault();
		this.scrollBy(direction);
	}
}
