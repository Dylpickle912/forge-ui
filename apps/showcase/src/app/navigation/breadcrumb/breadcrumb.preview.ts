import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { BREADCRUMB_DOC } from './breadcrumb.api';

/**
 * Routed page for Breadcrumb. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `breadcrumb-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-breadcrumb-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class BreadcrumbPreview {
	protected readonly doc = BREADCRUMB_DOC;
}
