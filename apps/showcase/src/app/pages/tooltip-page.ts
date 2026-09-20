import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmTooltip, HlmTooltipTrigger } from '@forge-ui';
import { CorTooltipDirective, TooltipPosition } from '@forge-ui/engine';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { TOOLTIP_DOC } from '../shared/docs-registry';

const POSITIONS: TooltipPosition[] = ['above', 'below', 'left', 'right', 'before', 'after'];

@Component({
	selector: 'app-tooltip-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmTooltip,
		HlmTooltipTrigger,
		CorTooltipDirective,
		DocsPage,
		DocsPreview,
		DocsSection,
	],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<button hlmButton appearance="outline" hlmTooltip="Re-runs the last failed job" position="above">
					Retry
				</button>
				<button hlmButton appearance="outline" size="icon" aria-label="Settings" hlmTooltip="Settings">
					<span class="block size-2.5 rounded-[1px] bg-current"></span>
				</button>
				<button hlmButton appearance="outline" hlmTooltip="Not shown" hlmTooltipDisabled>Disabled tooltip</button>
			</docs-preview>

			<docs-section heading="position">
				<docs-preview layout="start">
					@for (position of positions; track position) {
						<button hlmButton appearance="outline" size="sm" [hlmTooltip]="position" [position]="position">
							{{ position }}
						</button>
					}
				</docs-preview>
			</docs-section>

			<docs-section heading="rich content">
				<docs-preview layout="start">
					<hlm-tooltip>
						<ng-template corTooltipContent>
							<span class="font-medium">Deploy to production</span>
							<span class="opacity-70"> · ⌘↵</span>
						</ng-template>
						<button hlmButton color="primary" hlmTooltipTrigger position="below">Deploy</button>
					</hlm-tooltip>
				</docs-preview>
			</docs-section>
		</docs-page>
	`,
})
export class TooltipPage {
	protected readonly doc = TOOLTIP_DOC;
	protected readonly positions = POSITIONS;
}
