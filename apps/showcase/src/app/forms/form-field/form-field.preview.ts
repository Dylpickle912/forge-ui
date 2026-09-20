import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { FORM_FIELD_DOC } from './form-field.api';
import { FormFieldBasicExample } from './form-field-basic.example';
import { FormFieldEagerExample } from './form-field-eager.example';

/** Routed page for Form Field: the examples here, then everything from `form-field.api.ts`. */
@Component({
	selector: 'app-form-field-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, FormFieldBasicExample, FormFieldEagerExample],
	template: `
		<docs-page [doc]="doc">
			<app-form-field-basic-example />

			<docs-section heading="when the message appears">
				<app-form-field-eager-example />
			</docs-section>
		</docs-page>
	`,
})
export class FormFieldPreview {
	protected readonly doc = FORM_FIELD_DOC;
}
