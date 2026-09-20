import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { EMPTY_DOC } from './empty.api';
import { EmptyBasicExample } from './empty-basic.example';
import { EmptySituationsExample } from './empty-situations.example';

/** Routed page for Empty: the examples here, then everything from `empty.api.ts`. */
@Component({
	selector: 'app-empty-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, EmptyBasicExample, EmptySituationsExample],
	template: `
		<docs-page [doc]="doc">
			<app-empty-basic-example />

			<docs-section heading="three situations, three sets of words">
				<app-empty-situations-example />
			</docs-section>
		</docs-page>
	`,
})
export class EmptyPreview {
	protected readonly doc = EMPTY_DOC;
}
