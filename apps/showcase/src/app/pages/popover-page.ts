import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { CorPopover, CorPopoverAlign, CorPopoverContent, CorPopoverSide, CorPopoverTrigger } from '@forge-ui/engine';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { POPOVER_DOC } from '../shared/docs-registry';

const SIDES: CorPopoverSide[] = ['top', 'right', 'bottom', 'left'];
const ALIGNS: CorPopoverAlign[] = ['start', 'center', 'end'];

@Component({
	selector: 'app-popover-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmPopoverContent,
		CorPopover,
		CorPopoverContent,
		CorPopoverTrigger,
		DocsPage,
		DocsPreview,
		DocsSection,
	],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<cor-popover #main side="bottom" align="center" [sideOffset]="8">
					<div hlmPopoverContent *corPopoverContent>
						<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Build settings</h4>
						<p class="m-0 text-sm">Builds run on every push to a tracked branch.</p>
					</div>
				</cor-popover>
				<button hlmButton appearance="outline" [corPopoverTriggerFor]="main">Build settings</button>
			</docs-preview>

			<docs-section heading="side">
				<docs-preview layout="start">
					@for (side of sides; track side) {
						<cor-popover #sidePopover [side]="side" [sideOffset]="8">
							<div hlmPopoverContent *corPopoverContent class="w-auto py-2">
								<p class="m-0 font-mono text-xs">side="{{ side }}"</p>
							</div>
						</cor-popover>
						<button hlmButton appearance="outline" size="sm" [corPopoverTriggerFor]="sidePopover">
							{{ side }}
						</button>
					}
				</docs-preview>
			</docs-section>

			<docs-section heading="align">
				<docs-preview layout="start">
					@for (align of aligns; track align) {
						<cor-popover #alignPopover side="bottom" [align]="align" [sideOffset]="8">
							<div hlmPopoverContent *corPopoverContent class="w-auto py-2">
								<p class="m-0 font-mono text-xs">align="{{ align }}"</p>
							</div>
						</cor-popover>
						<button hlmButton appearance="outline" size="sm" [corPopoverTriggerFor]="alignPopover">
							{{ align }}
						</button>
					}
				</docs-preview>
			</docs-section>
		</docs-page>
	`,
})
export class PopoverPage {
	protected readonly doc = POPOVER_DOC;
	protected readonly sides = SIDES;
	protected readonly aligns = ALIGNS;
}
