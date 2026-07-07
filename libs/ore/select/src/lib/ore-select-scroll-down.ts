import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, interval, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { OreSelectContent } from './ore-select-content';

@Directive({
	selector: '[oreSelectScrollDown]',
	host: {
		'aria-hidden': 'true',
		'[attr.data-hidden]': '!_showScrollDown() ? "" : null',
		'(mouseenter)': '_scrollDown()',
	},
})
export class OreSelectScrollDown {
	private readonly _el = inject(ElementRef);
	private readonly _destroyRef = inject(DestroyRef);
	private readonly _selectContent = inject(OreSelectContent);

	protected readonly _showScrollDown = this._selectContent.showScrollDown;

	private readonly _endReached = new Subject<boolean>();

	protected _scrollDown() {
		const mouseLeave$ = fromEvent(this._el.nativeElement, 'mouseleave');

		// 15ms is slightly faster than 60fps (16.6ms), ensuring a smooth animation loop.
		interval(15)
			.pipe(takeUntil(mouseLeave$), takeUntil(this._endReached), takeUntilDestroyed(this._destroyRef))
			.subscribe(() => this._selectContent.scrollDown(() => this._endReached.next(true)));
	}
}
