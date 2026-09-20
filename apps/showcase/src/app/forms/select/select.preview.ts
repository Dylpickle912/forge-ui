import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SELECT_DOC } from './select.api';

/**
 * Routed page for Select. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `select-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-select-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class SelectPreview {
	protected readonly doc = SELECT_DOC;
}
