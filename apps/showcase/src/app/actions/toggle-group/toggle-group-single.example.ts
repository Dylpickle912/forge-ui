import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmToggleGroup, HlmToggleGroupItem } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** One of many, welded into a segmented control. Pressing the pressed item clears it. */
@Component({
	selector: 'app-toggle-group-single-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmToggleGroup, HlmToggleGroupItem, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<div
					hlmToggleGroup
					id="tgg-align"
					appearance="joined"
					[(value)]="align"
					aria-label="Text alignment"
				>
					<button hlmToggleGroupItem id="tgg-left" value="left">Left</button>
					<button hlmToggleGroupItem id="tgg-center" value="center">Center</button>
					<button hlmToggleGroupItem id="tgg-right" value="right">Right</button>
				</div>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">value = {{ align() ?? 'null' }}</span>
			</div>
		</docs-preview>
	`,
})
export class ToggleGroupSingleExample {
	protected readonly align = signal<string | null>('left');
}
