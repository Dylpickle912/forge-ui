import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { INPUT_GROUP_DOC } from './input-group.api';
import { InputGroupBasicExample } from './input-group-basic.example';
import { InputGroupStatesExample } from './input-group-states.example';

/** Routed page for Input Group: the examples here, then everything from `input-group.api.ts`. */
@Component({
	selector: 'app-input-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, InputGroupBasicExample, InputGroupStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-input-group-basic-example />

			<docs-section heading="sizes & states">
				<app-input-group-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class InputGroupPreview {
	protected readonly doc = INPUT_GROUP_DOC;
}
