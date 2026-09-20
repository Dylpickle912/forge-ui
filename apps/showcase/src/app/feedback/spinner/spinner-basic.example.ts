import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSpinner } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The default indicator with its projected screen-reader label. */
@Component({
	selector: 'app-spinner-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmSpinner, DocsPreview],
	template: `
		<docs-preview>
			<hlm-spinner class="text-4xl">Loading projects</hlm-spinner>
		</docs-preview>
	`,
})
export class SpinnerBasicExample {}
