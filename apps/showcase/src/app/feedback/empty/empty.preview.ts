import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { EMPTY_DOC } from './empty.api';

/**
 * Routed page for Empty. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `empty-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-empty-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class EmptyPreview {
	protected readonly doc = EMPTY_DOC;
}
