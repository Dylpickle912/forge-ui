import { ChangeDetectionStrategy, Component } from '@angular/core';
import { paginationSlots } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const CASES = [
	{ label: 'page 1 of 20', page: 1, total: 20 },
	{ label: 'page 3 of 20', page: 3, total: 20 },
	{ label: 'page 10 of 20', page: 10, total: 20 },
	{ label: 'page 18 of 20', page: 18, total: 20 },
	{ label: 'page 5 of 8', page: 5, total: 8 },
	{ label: 'page 4 of 7 (nothing to hide)', page: 4, total: 7 },
] as const;

/**
 * What the algorithm produces at each position. Note that nothing ever elides a single page,
 * and the number of slots stays constant while there is enough to fill it.
 */
@Component({
	selector: 'app-pagination-shapes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[32rem] flex-col gap-2">
				@for (item of rows; track item.label) {
					<div class="flex items-center justify-between gap-4 text-sm">
						<span class="text-pulsar-text-color-subtle">{{ item.label }}</span>
						<span class="font-mono text-xs text-pulsar-text-color-default">{{ item.slots }}</span>
					</div>
				}
			</div>
		</docs-preview>
	`,
})
export class PaginationShapesExample {
	protected readonly rows = CASES.map((c) => ({
		label: c.label,
		slots: paginationSlots(c.page, c.total, 1)
			.map((slot) => (slot === 'ellipsis' ? '…' : String(slot)))
			.join('  '),
	}));
}
