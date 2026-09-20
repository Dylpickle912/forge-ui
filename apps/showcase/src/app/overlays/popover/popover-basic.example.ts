import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CorPopover, CorPopoverContent, CorPopoverTrigger, HlmButton, HlmPopoverContent } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The default panel: anchored below its trigger, centred, with no backdrop. */
@Component({
	selector: 'app-popover-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, CorPopover, CorPopoverContent, DocsPreview, CorPopoverTrigger],
	template: `
		<docs-preview>
			<cor-popover side="bottom" align="center" [sideOffset]="8">
				<button hlmButton corPopoverTrigger appearance="outline">Build settings</button>
				<div hlmPopoverContent *corPopoverContent>
					<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Build settings</h4>
					<p class="m-0 text-sm">Builds run on every push to a tracked branch.</p>
				</div>
			</cor-popover>
		</docs-preview>
	`,
})
export class PopoverBasicExample {}
