import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSpinner } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Sized in `em`, so the surrounding type scale drives it. */
@Component({
	selector: 'app-spinner-sizes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmSpinner, DocsPreview],
	template: `
		<docs-preview layout="start">
			<hlm-spinner class="text-sm">Small</hlm-spinner>
			<hlm-spinner class="text-xl">Medium</hlm-spinner>
			<hlm-spinner class="text-3xl">Large</hlm-spinner>
		</docs-preview>
	`,
})
export class SpinnerSizesExample {}
