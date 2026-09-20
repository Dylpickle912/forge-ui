import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmSpinner } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Inside pending buttons and beside body text, inheriting each one's size and colour. */
@Component({
	selector: 'app-spinner-in-context-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmSpinner, DocsPreview],
	template: `
		<docs-preview layout="start">
			<button hlmButton color="primary" disabled>
				<hlm-spinner class="text-pulsar-primary-background-text">Deploying</hlm-spinner>
				Deploying
			</button>
			<button hlmButton appearance="outline" disabled>
				<hlm-spinner>Checking</hlm-spinner>
				Checking status
			</button>
			<span class="flex items-center gap-2 text-sm text-pulsar-text-color-subtle">
				<hlm-spinner>Syncing</hlm-spinner>
				Syncing workspace…
			</span>
		</docs-preview>
	`,
})
export class SpinnerInContextExample {}
