import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { BrnPopover, BrnPopoverAlign, BrnPopoverContent, BrnPopoverTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const ALIGNS: BrnPopoverAlign[] = ['start', 'center', 'end'];

/** Alignment along the chosen side. */
@Component({
	selector: 'app-popover-align-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, BrnPopover, BrnPopoverContent, BrnPopoverTrigger, DocsPreview],
	template: `
		<docs-preview layout="start">
			@for (align of aligns; track align) {
				<brn-popover side="bottom" [align]="align" [sideOffset]="8">
					<button hlmButton brnPopoverTrigger appearance="outline" size="sm">
						{{ align }}
					</button>
					<div hlmPopoverContent *brnPopoverContent class="w-auto py-2">
						<p class="m-0 font-mono text-xs">align="{{ align }}"</p>
					</div>
				</brn-popover>
			}
		</docs-preview>
	`,
})
export class PopoverAlignExample {
	protected readonly aligns = ALIGNS;
}
