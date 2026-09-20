import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { COLLAPSIBLE_DOC } from './collapsible.api';
import { CollapsibleBasicExample } from './collapsible-basic.example';
import { CollapsibleStatesExample } from './collapsible-states.example';

/** Routed page for Collapsible: the examples here, then everything from `collapsible.api.ts`. */
@Component({
	selector: 'app-collapsible-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, CollapsibleBasicExample, CollapsibleStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-collapsible-basic-example />

			<docs-section heading="initial & disabled state">
				<app-collapsible-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class CollapsiblePreview {
	protected readonly doc = COLLAPSIBLE_DOC;
}
