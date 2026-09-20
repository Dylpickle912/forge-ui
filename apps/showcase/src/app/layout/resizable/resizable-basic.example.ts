import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmResizable, HlmResizableHandle, HlmResizablePanel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Drag the divider, or focus it and use the arrow keys — Home and End jump to the limits. */
@Component({
	selector: 'app-resizable-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmResizable, HlmResizablePanel, HlmResizableHandle, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full flex-col gap-3">
				<div
					hlmResizable
					id="rs-split"
					[(size)]="split"
					[min]="20"
					[max]="80"
					class="h-56 overflow-hidden rounded-pulsar-default border border-pulsar-border-color-subtle"
				>
					<div hlmResizablePanel id="rs-panel" class="bg-pulsar-background-color-subtle p-4">
						<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Navigation</h4>
						<p class="m-0 text-xs text-pulsar-text-color-subtle">
							This panel is sized as a percentage, so resizing the window keeps the proportion.
						</p>
					</div>

					<div hlmResizableHandle id="rs-handle" aria-label="Resize navigation panel"></div>

					<div class="min-w-0 flex-1 overflow-auto p-4">
						<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Content</h4>
						<p class="m-0 text-xs text-pulsar-text-color-subtle">
							This one has no directive at all — it simply takes what is left, so the two panels
							cannot disagree about how much space there is.
						</p>
					</div>
				</div>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">size = {{ split().toFixed(0) }}%</span>
			</div>
		</docs-preview>
	`,
})
export class ResizableBasicExample {
	protected readonly split = signal(30);
}
