import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SEPARATOR_DOC } from './separator.api';

/**
 * Routed page for Separator. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `separator-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-separator-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class SeparatorPreview {
	protected readonly doc = SEPARATOR_DOC;
}
