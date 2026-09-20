import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TOGGLE_DOC } from './toggle.api';
import { ToggleBasicExample } from './toggle-basic.example';
import { ToggleVariantsExample } from './toggle-variants.example';

/** Routed page for Toggle: the examples here, then everything from `toggle.api.ts`. */
@Component({
	selector: 'app-toggle-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ToggleBasicExample, ToggleVariantsExample],
	template: `
		<docs-page [doc]="doc">
			<app-toggle-basic-example />

			<docs-section heading="appearance & size">
				<app-toggle-variants-example />
			</docs-section>
		</docs-page>
	`,
})
export class TogglePreview {
	protected readonly doc = TOGGLE_DOC;
}
