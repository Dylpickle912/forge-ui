import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { FORM_FIELD_DOC } from './form-field.api';

/**
 * Routed page for Form Field. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `form-field-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-form-field-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class FormFieldPreview {
	protected readonly doc = FORM_FIELD_DOC;
}
