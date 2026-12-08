import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CONFIRMATION_DOC } from './confirmation.api';
import { ConfirmationBasicExample } from './confirmation-basic.example';

/**
 * Routed page for Confirmation. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `confirmation-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-confirmation-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, ConfirmationBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-confirmation-basic-example />
		</docs-page>
	`,
})
export class ConfirmationPreview {
	protected readonly doc = CONFIRMATION_DOC;
}
