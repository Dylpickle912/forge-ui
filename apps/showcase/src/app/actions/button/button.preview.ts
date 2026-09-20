import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { BUTTON_DOC } from './button.api';
import { ButtonBasicExample } from './button-basic.example';
import { ButtonMatrixExample } from './button-matrix.example';
import { ButtonSizesExample } from './button-sizes.example';
import { ButtonStatesExample } from './button-states.example';

/** Routed page for Button: the examples in this directory, then everything from `button.api.ts`. */
@Component({
	selector: 'app-button-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		DocsPage,
		DocsSection,
		ButtonBasicExample,
		ButtonMatrixExample,
		ButtonSizesExample,
		ButtonStatesExample,
	],
	template: `
		<docs-page [doc]="doc">
			<app-button-basic-example />

			<docs-section heading="appearance × color">
				<app-button-matrix-example />
			</docs-section>

			<docs-section heading="sizes">
				<app-button-sizes-example />
			</docs-section>

			<docs-section heading="states">
				<app-button-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class ButtonPreview {
	protected readonly doc = BUTTON_DOC;
}
