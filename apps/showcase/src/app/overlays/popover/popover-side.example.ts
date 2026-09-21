import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	BrnPopover,
	BrnPopoverContent,
	BrnPopoverSide,
	BrnPopoverTrigger,
	HlmButton,
	HlmPopoverContent,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const SIDES: BrnPopoverSide[] = ['top', 'right', 'bottom', 'left'];

/** Each preferred edge of the trigger; the panel flips when it would overflow. */
@Component({
	selector: 'app-popover-side-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmPopoverContent, BrnPopover, BrnPopoverContent, BrnPopoverTrigger, DocsPreview],
	template: `
		<docs-preview layout="start">
			@for (side of sides; track side) {
				<brn-popover [side]="side" [sideOffset]="8">
					<button hlmButton appearance="outline" size="sm" brnPopoverTrigger>
						{{ side }}
					</button>
					<div hlmPopoverContent *brnPopoverContent class="w-auto py-2">
						<p class="m-0 font-mono text-xs">side="{{ side }}"</p>
					</div>
				</brn-popover>
			}
		</docs-preview>
	`,
})
export class PopoverSideExample {
	protected readonly sides = SIDES;
}
