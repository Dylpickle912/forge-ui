import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { PROGRESS_DOC } from './progress.api';
import { ProgressBasicExample } from './progress-basic.example';
import { ProgressVariantsExample } from './progress-variants.example';

/** Routed page for Progress: the examples here, then everything from `progress.api.ts`. */
@Component({
	selector: 'app-progress-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ProgressBasicExample, ProgressVariantsExample],
	template: `
		<docs-page [doc]="doc">
			<app-progress-basic-example />

			<docs-section heading="sizes, colours & other ranges">
				<app-progress-variants-example />
			</docs-section>
		</docs-page>
	`,
})
export class ProgressPreview {
	protected readonly doc = PROGRESS_DOC;
}
