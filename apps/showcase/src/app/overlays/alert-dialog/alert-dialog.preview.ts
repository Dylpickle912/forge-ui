import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ALERT_DIALOG_DOC } from './alert-dialog.api';

/**
 * Routed page for Alert Dialog. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `alert-dialog-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-alert-dialog-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class AlertDialogPreview {
	protected readonly doc = ALERT_DIALOG_DOC;
}
