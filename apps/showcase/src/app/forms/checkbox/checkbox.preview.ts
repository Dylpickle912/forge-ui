import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { CHECKBOX_DOC } from './checkbox.api';
import { CheckboxBasicExample } from './checkbox-basic.example';
import { CheckboxIndeterminateExample } from './checkbox-indeterminate.example';
import { CheckboxStatesExample } from './checkbox-states.example';

/** Routed page for Checkbox: the examples here, then everything from `checkbox.api.ts`. */
@Component({
	selector: 'app-checkbox-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, CheckboxBasicExample, CheckboxIndeterminateExample, CheckboxStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-checkbox-basic-example />

			<docs-section heading="indeterminate">
				<app-checkbox-indeterminate-example />
			</docs-section>

			<docs-section heading="sizes & states">
				<app-checkbox-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class CheckboxPreview {
	protected readonly doc = CHECKBOX_DOC;
}
