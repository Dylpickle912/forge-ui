import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TEXT_WITH_SPINNER_DOC } from './text-with-spinner.api';

/**
 * Routed page for Text with Spinner. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `text-with-spinner-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-text-with-spinner-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TextWithSpinnerPreview {
	protected readonly doc = TEXT_WITH_SPINNER_DOC;
}
