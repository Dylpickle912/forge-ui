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
				<cor-popover side="bottom" [align]="align" [sideOffset]="8">
					<button hlmButton corPopoverTrigger appearance="outline" size="sm">
						{{ align }}
					</button>
					<div hlmPopoverContent *corPopoverContent class="w-auto py-2">
						<p class="m-0 font-mono text-xs">align="{{ align }}"</p>
					</div>
				</cor-popover>
			}
		</docs-preview>
	`,
})
export class PopoverAlignExample {
	protected readonly aligns = ALIGNS;
}
