import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { CorPopover, CorPopoverContent, CorPopoverTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The default panel: anchored below its trigger, centred, with no backdrop. */
@Component({
	selector: 'app-popover-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, CorPopover, CorPopoverContent, CorPopoverTrigger, DocsPreview],
	template: `
		<docs-preview>
			<cor-popover #main side="bottom" align="center" [sideOffset]="8">
				<div hlmPopoverContent *corPopoverContent>
					<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Build settings</h4>
					<p class="m-0 text-sm">Builds run on every push to a tracked branch.</p>
				</div>
			</cor-popover>
			<button hlmButton appearance="outline" [corPopoverTriggerFor]="main">Build settings</button>
		</docs-preview>
	`,
})
export class PopoverBasicExample {}
