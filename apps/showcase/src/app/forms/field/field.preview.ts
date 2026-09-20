import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { FIELD_DOC } from './field.api';

/**
 * Routed page for Field. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `field-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-field-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class FieldPreview {
	protected readonly doc = FIELD_DOC;
}
