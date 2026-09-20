import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { PAGINATION_DOC } from './pagination.api';

/**
 * Routed page for Pagination. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `pagination-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-pagination-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class PaginationPreview {
	protected readonly doc = PAGINATION_DOC;
}
