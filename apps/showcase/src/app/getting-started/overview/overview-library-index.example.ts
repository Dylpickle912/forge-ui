import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DOC_STATUS_META, DOC_STATUSES, DocStatus } from '../../shared/docs-model';
import { ELEMENT_INDEX } from '../../shared/docs-registry';

/**
 * Every element the library intends to ship, grouped by how far along it is. Planned elements
 * link to their scaffold page, so the index doubles as the roadmap.
 */
@Component({
	selector: 'app-overview-library-index-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
	host: { class: 'flex flex-col gap-5' },
	template: `
		@for (bucket of buckets(); track bucket.status) {
			<div class="flex flex-col gap-2">
				<div class="flex items-baseline gap-2">
					<span class="size-1.5 shrink-0 rounded-full" [class]="bucket.meta.dot"></span>
					<h3 class="m-0 text-[13px] font-medium text-pulsar-text-color-strong">{{ bucket.meta.label }}</h3>
					<span class="font-mono text-xs text-pulsar-text-color-subtle">{{ bucket.items.length }}</span>
					<span class="text-xs text-pulsar-text-color-subtle">{{ bucket.meta.meaning }}</span>
				</div>
				<div class="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2">
					@for (doc of bucket.items; track doc.id) {
						<a
							[routerLink]="'/' + doc.id"
							[title]="doc.title + ' — ' + bucket.meta.label"
							class="flex items-center justify-between gap-2 rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default px-3 py-2.5 font-mono text-[13px] text-pulsar-text-color-default no-underline hover:border-pulsar-border-color-strong"
						>
							<span class="truncate">{{ doc.id }}</span>
							<span class="size-1.5 shrink-0 rounded-full" [class]="bucket.meta.dot"></span>
						</a>
					}
				</div>
			</div>
		}
	`,
})
export class OverviewLibraryIndexExample {
	protected readonly buckets = computed(() =>
		DOC_STATUSES.map((status: DocStatus) => ({
			status,
			meta: DOC_STATUS_META[status],
			items: ELEMENT_INDEX.filter((doc) => doc.status === status),
		})).filter((bucket) => bucket.items.length > 0),
	);
}
