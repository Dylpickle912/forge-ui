import { booleanAttribute, Directive, ElementRef, HOST_TAG_NAME, inject, input } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { filter, fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Directive({
	selector: 'a[brnButton], button[brnButton]',
	host: {
		'[attr.tabindex]': 'disabled() ? -1 : null',
		'[attr.disabled]': '!isAnchor && disabled() || null',
		'[attr.data-disabled]': 'disabled() || null'
	}
})
export class BrnButton {
	public readonly disabled = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});
	protected readonly isAnchor = inject(HOST_TAG_NAME) === 'a';
	private readonly _elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

	constructor() {
		if (this.isAnchor) {
			fromEvent(this._elementRef.nativeElement, 'click').pipe(
				filter(() => this.disabled()),
				takeUntilDestroyed()
			).subscribe((event: Event) => {
				event.preventDefault();
				event.stopImmediatePropagation();
			});
		}
	}
}
