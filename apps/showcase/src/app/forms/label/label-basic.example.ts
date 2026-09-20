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
					class="h-8 rounded-pulsar-default border border-pulsar-border-color-default bg-pulsar-background-color-default px-2.5 text-sm text-pulsar-text-color-default placeholder:text-pulsar-text-color-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-pulsar-primary"
				/>
			</div>
		</docs-preview>
	`,
})
export class LabelBasicExample {}
