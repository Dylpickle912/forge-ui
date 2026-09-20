import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CHECKBOX_DOC } from './checkbox.api';

/**
 * Routed page for Checkbox. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `checkbox-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-checkbox-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CheckboxPreview {
	protected readonly doc = CHECKBOX_DOC;
}
