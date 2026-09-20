import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { CorPopover, CorPopoverContent, CorPopoverSide, CorPopoverTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const SIDES: CorPopoverSide[] = ['top', 'right', 'bottom', 'left'];

/** Each preferred edge of the trigger; the panel flips when it would overflow. */
@Component({
	selector: 'app-popover-side-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, CorPopover, CorPopoverContent, CorPopoverTrigger, DocsPreview],
	template: `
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
	`,
})
export class PopoverSideExample {
	protected readonly sides = SIDES;
}
