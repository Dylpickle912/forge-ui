import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrnPopover, BrnPopoverContent, BrnPopoverTrigger, HlmButton, HlmPopoverContent } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The default panel: anchored below its trigger, centred, with no backdrop. */
@Component({
	selector: 'app-popover-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, BrnPopover, BrnPopoverContent, DocsPreview, BrnPopoverTrigger],
	template: `
		<docs-preview>
			<brn-popover side="bottom" align="center" [sideOffset]="8">
				<button hlmButton brnPopoverTrigger appearance="outline">Build settings</button>
				<div hlmPopoverContent *brnPopoverContent>
					<h4 class="m-0 mb-1 text-sm font-medium text-pulsar-text-color-strong">Build settings</h4>
					<p class="m-0 text-sm">Builds run on every push to a tracked branch.</p>
				</div>
			</brn-popover>
		</docs-preview>
	`,
})
export class PopoverBasicExample {}
