import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { UTILS_DOC } from './utils.api';

/**
 * Routed page for Utils. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `utils-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-utils-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class UtilsPreview {
	protected readonly doc = UTILS_DOC;
}
