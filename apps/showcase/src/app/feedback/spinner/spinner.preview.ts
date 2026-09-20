import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { SPINNER_DOC } from './spinner.api';
import { SpinnerBasicExample } from './spinner-basic.example';
import { SpinnerSizesExample } from './spinner-sizes.example';
import { SpinnerInContextExample } from './spinner-in-context.example';

/** Routed page for Spinner: the examples in this directory, then everything from `spinner.api.ts`. */
@Component({
	selector: 'app-spinner-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, SpinnerBasicExample, SpinnerSizesExample, SpinnerInContextExample],
	template: `
		<docs-page [doc]="doc">
			<app-spinner-basic-example />

			<docs-section heading="sizes">
				<app-spinner-sizes-example />
			</docs-section>

			<docs-section heading="in context">
				<app-spinner-in-context-example />
			</docs-section>
		</docs-page>
	`,
})
export class SpinnerPreview {
	protected readonly doc = SPINNER_DOC;
}
