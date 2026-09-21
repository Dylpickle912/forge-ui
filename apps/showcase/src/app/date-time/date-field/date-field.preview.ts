import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { DATE_FIELD_DOC } from './date-field.api';
import { DateFieldBasicExample } from './date-field-basic.example';
import { DateFieldStatesExample } from './date-field-states.example';

/** Routed page for Date Field: the examples here, then everything from `date-field.api.ts`. */
@Component({
	selector: 'app-date-field-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, DateFieldBasicExample, DateFieldStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-date-field-basic-example />

			<docs-section heading="granularity, locale & states">
				<app-date-field-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class DateFieldPreview {
	protected readonly doc = DATE_FIELD_DOC;
}
