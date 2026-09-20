import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmTooltip, HlmTooltipTrigger } from '@forge-ui';
import { CorTooltipDirective } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Markup instead of a string: wrap the trigger and project a `corTooltipContent` template. */
@Component({
	selector: 'app-tooltip-rich-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmTooltip, HlmTooltipTrigger, CorTooltipDirective, DocsPreview],
	template: `
		<docs-preview layout="start">
			<hlm-tooltip>
				<ng-template corTooltipContent>
					<span class="font-medium">Deploy to production</span>
					<span class="opacity-70"> · ⌘↵</span>
				</ng-template>
				<button hlmButton color="primary" hlmTooltipTrigger position="below">Deploy</button>
			</hlm-tooltip>
		</docs-preview>
	`,
})
export class TooltipRichExample {}
