import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnPagination, HlmPagination, HlmPaginationEllipsis, HlmPaginationLink, HlmPaginationList } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Page through it — the control keeps its width, and no gap ever hides a single page. */
@Component({
	selector: 'app-pagination-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmPagination, HlmPaginationList, HlmPaginationLink, HlmPaginationEllipsis, BrnPagination, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full flex-col items-center gap-3">
				<nav hlmPagination #p="brnPagination" id="pag-basic" [(page)]="page" [total]="20">
					<ol hlmPaginationList>
						<li>
							<button
								hlmPaginationLink
								id="pag-prev"
								[disabled]="!p.canGoPrevious()"
								(click)="p.previous()"
							>
								Previous
							</button>
						</li>

						@for (slot of p.slots(); track $index) {
							<li>
								@if (slot === 'ellipsis') {
									<span hlmPaginationEllipsis aria-label="More pages">…</span>
								} @else {
									<button
										hlmPaginationLink
										[id]="'pag-page-' + slot"
										[active]="slot === p.page()"
										[attr.aria-label]="'Page ' + slot"
										(click)="p.goTo(slot)"
									>
										{{ slot }}
									</button>
								}
							</li>
						}

						<li>
							<button hlmPaginationLink id="pag-next" [disabled]="!p.canGoNext()" (click)="p.next()">
								Next
							</button>
						</li>
					</ol>
				</nav>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">page = {{ page() }} of 20</span>
			</div>
		</docs-preview>
	`,
})
export class PaginationBasicExample {
	protected readonly page = signal(1);
}
