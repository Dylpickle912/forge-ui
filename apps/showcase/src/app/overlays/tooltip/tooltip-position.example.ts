import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmTooltipTrigger } from '@forge-ui';
import { TooltipPosition } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const POSITIONS: TooltipPosition[] = ['above', 'below', 'left', 'right', 'before', 'after'];

/** Every placement relative to the trigger; `before`/`after` follow the writing direction. */
@Component({
	selector: 'app-tooltip-position-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmTooltipTrigger, DocsPreview],
	template: `
		<docs-preview layout="start">
			@for (position of positions; track position) {
				<button hlmButton appearance="outline" size="sm" [hlmTooltip]="position" [position]="position">
					{{ position }}
				</button>
			}
		</docs-preview>
	`,
})
export class TooltipPositionExample {
	protected readonly positions = POSITIONS;
}
