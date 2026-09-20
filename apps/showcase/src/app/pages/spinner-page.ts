import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmSpinner } from '@forge-ui';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { SPINNER_DOC } from '../shared/docs-registry';

@Component({
	selector: 'app-spinner-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, HlmSpinner, DocsPage, DocsPreview, DocsSection],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<hlm-spinner class="text-4xl">Loading projects</hlm-spinner>
			</docs-preview>

			<docs-section heading="sizes">
				<docs-preview layout="start">
					<hlm-spinner class="text-sm">Small</hlm-spinner>
					<hlm-spinner class="text-xl">Medium</hlm-spinner>
					<hlm-spinner class="text-3xl">Large</hlm-spinner>
				</docs-preview>
			</docs-section>

			<docs-section heading="in context">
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
			</docs-section>
		</docs-page>
	`,
})
export class SpinnerPage {
	protected readonly doc = SPINNER_DOC;
}
