import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { INPUT_DOC } from './input.api';
import { InputBasicExample } from './input-basic.example';
import { InputSizesExample } from './input-sizes.example';
import { InputStatesExample } from './input-states.example';

/** Routed page for Input: the examples in this directory, then everything from `input.api.ts`. */
@Component({
	selector: 'app-input-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, InputBasicExample, InputSizesExample, InputStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-input-basic-example />

			<docs-section heading="sizes">
				<app-input-sizes-example />
			</docs-section>

			<docs-section heading="states">
				<app-input-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class InputPreview {
	protected readonly doc = INPUT_DOC;
}
