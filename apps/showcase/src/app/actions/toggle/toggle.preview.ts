import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TOGGLE_DOC } from './toggle.api';

/**
 * Routed page for Toggle. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `toggle-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-toggle-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TogglePreview {
	protected readonly doc = TOGGLE_DOC;
}
