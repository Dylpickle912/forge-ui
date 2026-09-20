import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { CorPopover, CorPopoverAlign, CorPopoverContent, CorPopoverTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const ALIGNS: CorPopoverAlign[] = ['start', 'center', 'end'];

/** Alignment along the chosen side. */
@Component({
	selector: 'app-popover-align-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, CorPopover, CorPopoverContent, CorPopoverTrigger, DocsPreview],
	template: `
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
	`,
})
export class PopoverAlignExample {
	protected readonly aligns = ALIGNS;
}
