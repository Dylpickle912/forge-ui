import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CONFIRMATION_DOC } from './confirmation.api';

/**
 * Routed page for Confirmation. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `confirmation-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-confirmation-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ConfirmationPreview {
	protected readonly doc = CONFIRMATION_DOC;
}
