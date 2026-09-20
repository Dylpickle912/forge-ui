import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmResizable, HlmResizableHandle, HlmResizablePanel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A vertical split. Its handle answers to Up and Down, leaving Left and Right to the page. */
@Component({
	selector: 'app-resizable-vertical-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmResizable, HlmResizablePanel, HlmResizableHandle, DocsPreview],
	template: `
		<docs-preview>
			<div
				hlmResizable
				id="rs-vertical"
				orientation="vertical"
				[(size)]="split"
				[min]="25"
				[max]="75"
				class="h-64 w-full max-w-[28rem] overflow-hidden rounded-pulsar-default border border-pulsar-border-color-subtle"
			>
				<div hlmResizablePanel class="p-4">
					<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Editor</h4>
					<p class="m-0 text-xs text-pulsar-text-color-subtle">The part you are working in.</p>
				</div>

				<div hlmResizableHandle id="rs-vhandle" aria-label="Resize output panel"></div>

				<div class="min-h-0 flex-1 overflow-auto bg-pulsar-background-color-subtle p-4">
					<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Output</h4>
					<p class="m-0 font-mono text-xs text-pulsar-text-color-subtle">Build succeeded in 6.5s</p>
				</div>
			</div>
		</docs-preview>
	`,
})
export class ResizableVerticalExample {
	protected readonly split = signal(60);
}
