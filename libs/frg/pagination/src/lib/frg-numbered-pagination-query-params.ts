import type { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	model,
	numberAttribute,
	untracked,
} from '@angular/core';
import { FrgSelectImports } from '@forge-ui/frg/select';
import { classes } from '@forge-ui/frg/utils';
import { createPageArray, outOfBoundCorrection } from './frg-numbered-pagination';
import { FrgPagination } from './frg-pagination';
import { FrgPaginationContent } from './frg-pagination-content';
import { FrgPaginationEllipsis } from './frg-pagination-ellipsis';
import { FrgPaginationItem } from './frg-pagination-item';
import { FrgPaginationLink } from './frg-pagination-link';
import { FrgPaginationNext } from './frg-pagination-next';
import { FrgPaginationPrevious } from './frg-pagination-previous';

@Component({
	selector: 'frg-numbered-pagination-query-params',
	imports: [
		FrgPagination,
		FrgPaginationContent,
		FrgPaginationItem,
		FrgPaginationPrevious,
		FrgPaginationNext,
		FrgPaginationLink,
		FrgPaginationEllipsis,
		FrgSelectImports,
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex items-center gap-1 text-sm text-nowrap text-gray-600">
			<b>{{ totalItems() }}</b>
			total items |
			<b>{{ _lastPageNumber() }}</b>
			pages
		</div>

		<nav frgPagination>
			<ul frgPaginationContent>
				@if (showEdges() && !_isFirstPageActive()) {
					<li frgPaginationItem>
						<frg-pagination-previous
							[link]="link()"
							[queryParams]="{ page: currentPage() - 1 }"
							queryParamsHandling="merge"
						/>
					</li>
				}

				@for (page of _pages(); track page) {
					<li frgPaginationItem>
						@if (page === '...') {
							<frg-pagination-ellipsis />
						} @else {
							<a
								frgPaginationLink
								[link]="currentPage() !== page ? link() : undefined"
								[queryParams]="{ page }"
								queryParamsHandling="merge"
								[isActive]="currentPage() === page"
							>
								{{ page }}
							</a>
						}
					</li>
				}

				@if (showEdges() && !_isLastPageActive()) {
					<li frgPaginationItem>
						<frg-pagination-next
							[link]="link()"
							[queryParams]="{ page: currentPage() + 1 }"
							queryParamsHandling="merge"
						/>
					</li>
				}
			</ul>
		</nav>

		<!-- Show Page Size selector -->
		<frg-select [(value)]="itemsPerPage" class="ml-auto">
			<frg-select-trigger class="w-fit">
				<frg-select-value />
			</frg-select-trigger>
			<frg-select-content *frgSelectPortal>
				<frg-select-group>
					@for (pageSize of _pageSizesWithCurrent(); track pageSize) {
						<frg-select-item [value]="pageSize">{{ pageSize }}</frg-select-item>
					}
				</frg-select-group>
			</frg-select-content>
		</frg-select>
	`,
})
export class FrgNumberedPaginationQueryParams {
	/**
	 * The current (active) page.
	 */
	public readonly currentPage = model.required<number>();

	/**
	 * The number of items per paginated page.
	 */
	public readonly itemsPerPage = model.required<number>();

	/**
	 * The total number of items in the collection. Only useful when
	 * doing server-side paging, where the collection size is limited
	 * to a single page returned by the server API.
	 */
	public readonly totalItems = input.required<number, NumberInput>({
		transform: numberAttribute,
	});

	/**
	 * The URL path to use for the pagination links.
	 * Defaults to '.' (current path).
	 */
	public readonly link = input<string>('.');

	/**
	 * The number of page links to show.
	 */
	public readonly maxSize = input<number, NumberInput>(7, {
		transform: numberAttribute,
	});

	/**
	 * Show the first and last page buttons.
	 */
	public readonly showEdges = input<boolean, BooleanInput>(true, {
		transform: booleanAttribute,
	});

	/**
	 * The page sizes to show.
	 * Defaults to [10, 20, 50, 100]
	 */
	public readonly pageSizes = input<number[]>([10, 20, 50, 100]);

	protected readonly _pageSizesWithCurrent = computed(() => {
		const pageSizes = this.pageSizes();
		return pageSizes.includes(this.itemsPerPage())
			? pageSizes // if current page size is included, return the same array
			: [...pageSizes, this.itemsPerPage()].sort((a, b) => a - b); // otherwise, add current page size and sort the array
	});

	protected readonly _isFirstPageActive = computed(() => this.currentPage() === 1);
	protected readonly _isLastPageActive = computed(() => this.currentPage() === this._lastPageNumber());

	protected readonly _lastPageNumber = computed(() => {
		if (this.totalItems() < 1) {
			// when there are 0 or fewer (an error case) items, there are no "pages" as such,
			// but it makes sense to consider a single, empty page as the last page.
			return 1;
		}
		return Math.ceil(this.totalItems() / this.itemsPerPage());
	});

	protected readonly _pages = computed(() => {
		const correctedCurrentPage = outOfBoundCorrection(this.totalItems(), this.itemsPerPage(), this.currentPage());

		if (correctedCurrentPage !== this.currentPage()) {
			// update the current page
			untracked(() => this.currentPage.set(correctedCurrentPage));
		}

		return createPageArray(correctedCurrentPage, this.itemsPerPage(), this.totalItems(), this.maxSize());
	});

	constructor() {
		classes(() => 'flex items-center justify-between gap-2 px-4 py-2');
	}
}
