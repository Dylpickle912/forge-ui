import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmTooltipTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Plain-text tooltips, including one on an icon-only control and one suppressed. */
@Component({
	selector: 'app-tooltip-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmTooltipTrigger, DocsPreview],
	template: `
		<docs-preview>
			<button hlmButton appearance="outline" hlmTooltip="Re-runs the last failed job" position="above">
				Retry
			</button>
			<button hlmButton appearance="outline" size="icon" aria-label="Settings" hlmTooltip="Settings">
				<span class="block size-2.5 rounded-[1px] bg-current"></span>
			</button>
			<button hlmButton appearance="outline" hlmTooltip="Not shown" hlmTooltipDisabled>Disabled tooltip</button>
		</docs-preview>
	`,
})
export class TooltipBasicExample {}
