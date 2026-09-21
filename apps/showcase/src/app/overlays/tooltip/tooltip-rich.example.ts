import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmTooltip, HlmTooltipTrigger } from '@forge-ui';
import { BrnTooltipDirective } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Markup instead of a string: wrap the trigger and project a `brnTooltipContent` template.
 *
 * A templated tooltip carries no plain text to describe the trigger with, so this one spells
 * the description out — a text tooltip takes its own words and needs nothing.
 */
@Component({
	selector: 'app-tooltip-rich-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmTooltip, HlmTooltipTrigger, BrnTooltipDirective, DocsPreview],
	template: `
		<docs-preview layout="start">
			<hlm-tooltip>
				<ng-template brnTooltipContent>
					<span class="font-medium">Deploy to production</span>
					<span class="opacity-70">· ⌘↵</span>
				</ng-template>
				<button
					hlmButton
					color="primary"
					hlmTooltipTrigger
					position="below"
					aria-describedby="Deploy to production, ⌘↵"
				>
					Deploy
				</button>
			</hlm-tooltip>
		</docs-preview>
	`,
})
export class TooltipRichExample {}
