import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { PAGINATION_DOC } from './pagination.api';
import { PaginationBasicExample } from './pagination-basic.example';
import { PaginationShapesExample } from './pagination-shapes.example';

/** Routed page for Pagination: the examples here, then everything from `pagination.api.ts`. */
@Component({
	selector: 'app-pagination-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, PaginationBasicExample, PaginationShapesExample],
	template: `
		<docs-page [doc]="doc">
			<app-pagination-basic-example />

			<docs-section heading="what the window does at each position">
				<app-pagination-shapes-example />
			</docs-section>
		</docs-page>
	`,
})
export class PaginationPreview {
	protected readonly doc = PAGINATION_DOC;
}
