import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { SELECT_DOC } from './select.api';
import { SelectBasicExample } from './select-basic.example';
import { SelectStatesExample } from './select-states.example';

/** Routed page for Select: the examples here, then everything from `select.api.ts`. */
@Component({
	selector: 'app-select-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, SelectBasicExample, SelectStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-select-basic-example />

			<docs-section heading="sizes & states">
				<app-select-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class SelectPreview {
	protected readonly doc = SELECT_DOC;
}
