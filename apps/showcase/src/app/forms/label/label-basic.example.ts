import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A label wired to its control — clicking the text focuses the input. */
@Component({
	selector: 'app-label-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="demo-email">Email</label>
				<input
					id="demo-email"
					type="email"
					placeholder="you@example.com"
					class="h-8 rounded-forge-default border border-forge-border-color-default bg-forge-background-color-default px-2.5 text-sm text-forge-text-color-default placeholder:text-forge-text-color-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-forge-primary"
				/>
			</div>
		</docs-preview>
	`,
})
export class LabelBasicExample {}
