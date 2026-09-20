import { computed, Directive, input, model, numberAttribute, output } from '@angular/core';
import { NumberInput } from '@angular/cdk/coercion';
import { paginationSlots } from './cor-pagination-slots';

/**
 * Headless pagination.
 *
 * It holds the current page and works out which numbers to show. It does not navigate: whether
 * a page is a route, a query parameter or a fetch is the consumer's decision, and the elements
 * inside can be links or buttons to match. A pagination component that insists on being
 * buttons breaks the one thing users expect to be able to middle-click.
 */
@Directive({
	selector: '[corPagination]',
	exportAs: 'corPagination',
})
export class CorPagination {
	public readonly page = model(1);
	public readonly total = input<number, NumberInput>(1, { transform: numberAttribute });
	/** How many pages to show either side of the current one. */
	public readonly siblings = input<number, NumberInput>(1, { transform: numberAttribute });

	public readonly changed = output<number>();

	public readonly slots = computed(() => paginationSlots(this.page(), this.total(), this.siblings()));

	public readonly canGoPrevious = computed(() => this.page() > 1);
	public readonly canGoNext = computed(() => this.page() < this.total());

	public goTo(page: number): void {
		const clamped = Math.min(Math.max(page, 1), this.total());
		if (clamped === this.page()) return;

		this.page.set(clamped);
		this.changed.emit(clamped);
	}

	public previous(): void {
		this.goTo(this.page() - 1);
	}

	public next(): void {
		this.goTo(this.page() + 1);
	}
}
