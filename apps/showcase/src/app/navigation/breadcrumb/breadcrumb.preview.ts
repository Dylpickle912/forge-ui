import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { BREADCRUMB_DOC } from './breadcrumb.api';
import { BreadcrumbBasicExample } from './breadcrumb-basic.example';
import { BreadcrumbCollapsedExample } from './breadcrumb-collapsed.example';

/** Routed page for Breadcrumb: the examples here, then everything from `breadcrumb.api.ts`. */
@Component({
	selector: 'app-breadcrumb-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, BreadcrumbBasicExample, BreadcrumbCollapsedExample],
	template: `
		<docs-page [doc]="doc">
			<app-breadcrumb-basic-example />

			<docs-section heading="collapsing a long trail">
				<app-breadcrumb-collapsed-example />
			</docs-section>
		</docs-page>
	`,
})
export class BreadcrumbPreview {
	protected readonly doc = BREADCRUMB_DOC;
}
