import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { FIELD_DOC } from './field.api';
import { FieldBasicExample } from './field-basic.example';
import { FieldOrientationExample } from './field-orientation.example';
import { FieldErrorExample } from './field-error.example';

/** Routed page for Field: the examples here, then everything from `field.api.ts`. */
@Component({
	selector: 'app-field-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, FieldBasicExample, FieldOrientationExample, FieldErrorExample],
	template: `
		<docs-page [doc]="doc">
			<app-field-basic-example />

			<docs-section heading="orientation">
				<app-field-orientation-example />
			</docs-section>

			<docs-section heading="validation message">
				<app-field-error-example />
			</docs-section>
		</docs-page>
	`,
})
export class FieldPreview {
	protected readonly doc = FIELD_DOC;
}
