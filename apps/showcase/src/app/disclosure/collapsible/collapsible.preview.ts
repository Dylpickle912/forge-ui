import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { COLLAPSIBLE_DOC } from './collapsible.api';

/**
 * Routed page for Collapsible. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `collapsible-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-collapsible-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CollapsiblePreview {
	protected readonly doc = COLLAPSIBLE_DOC;
}
