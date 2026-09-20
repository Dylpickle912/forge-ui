import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmProgress } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Sizes, colours, and a range that is not a percentage. */
@Component({
	selector: 'app-progress-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmProgress, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-4">
				<hlm-progress id="prog-sm" size="sm" [value]="30" aria-label="Small" />
				<hlm-progress id="prog-md" [value]="55" aria-label="Default" />
				<hlm-progress id="prog-lg" size="lg" [value]="80" aria-label="Large" />

				<div class="h-px w-full bg-pulsar-border-color-subtle"></div>

				<hlm-progress color="success" [value]="100" aria-label="Complete" />
				<hlm-progress color="warning" [value]="92" aria-label="Nearly at your limit" />
				<hlm-progress id="prog-error" color="error" [value]="41" aria-label="Stalled" />

				<div class="h-px w-full bg-pulsar-border-color-subtle"></div>

				<div class="flex flex-col gap-1.5">
					<span class="text-sm text-pulsar-text-color-default">Step 7 of 12</span>
					<hlm-progress
						id="prog-steps"
						[value]="7"
						[max]="12"
						valueText="Step 7 of 12"
						aria-label="Setup progress"
					/>
				</div>
			</div>
		</docs-preview>
	`,
})
export class ProgressVariantsExample {}
