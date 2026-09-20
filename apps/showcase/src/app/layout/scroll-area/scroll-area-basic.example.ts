import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmScrollArea } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const CHANGES = [
	'Added Pagination, with the slot arithmetic split out and tested.',
	'Added Hover Card, which keeps itself open while the pointer crosses to the panel.',
	'Added Empty, separating "nothing yet" from "nothing matched".',
	'Added Item, with min-w-0 so long titles truncate instead of overflowing.',
	'Added Aspect Ratio, built on the CSS property rather than the padding hack.',
	'Added KBD, one element per key so each is its own word.',
	'Added Progress, where null means indeterminate rather than zero.',
	'Added Alert, whose role is a choice rather than a default.',
	'Added Card, with no role of its own.',
	'Added Separator, decorative unless told otherwise.',
	'Added Badge, with no live region.',
	'Fixed the dialog dismissal options, which had never actually worked.',
];

/** Tab into the list and use the arrow keys — the container takes focus so it can scroll. */
@Component({
	selector: 'app-scroll-area-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmScrollArea, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">vertical</span>
				<div
					hlmScrollArea
					id="sa-vertical"
					aria-label="Changelog"
					class="h-44 rounded-pulsar-default border border-pulsar-border-color-subtle p-3"
				>
					<ul class="m-0 flex list-none flex-col gap-2 p-0 text-sm text-pulsar-text-color-default">
						@for (change of changes; track change) {
							<li class="border-b border-pulsar-border-color-subtle pb-2 last:border-b-0">{{ change }}</li>
						}
					</ul>
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">horizontal</span>
				<div
					hlmScrollArea
					id="sa-horizontal"
					orientation="horizontal"
					aria-label="Tags"
					class="rounded-pulsar-default border border-pulsar-border-color-subtle p-3"
				>
					<div class="flex w-max gap-2">
						@for (change of changes; track change) {
							<span
								class="whitespace-nowrap rounded-pulsar-default bg-pulsar-background-color-subtle px-2.5 py-1 text-xs text-pulsar-text-color-default"
							>
								{{ change.split(' ')[1] }}
							</span>
						}
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class ScrollAreaBasicExample {
	protected readonly changes = CHANGES;
}
