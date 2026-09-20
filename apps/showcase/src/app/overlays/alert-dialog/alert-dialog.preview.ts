import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { ALERT_DIALOG_DOC } from './alert-dialog.api';
import { AlertDialogBasicExample } from './alert-dialog-basic.example';
import { AlertDialogAcknowledgeExample } from './alert-dialog-acknowledge.example';

/** Routed page for Alert Dialog: the examples here, then everything from `alert-dialog.api.ts`. */
@Component({
	selector: 'app-alert-dialog-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, AlertDialogBasicExample, AlertDialogAcknowledgeExample],
	template: `
		<docs-page [doc]="doc">
			<app-alert-dialog-basic-example />

			<docs-section heading="a single acknowledgement">
				<app-alert-dialog-acknowledge-example />
			</docs-section>
		</docs-page>
	`,
})
export class AlertDialogPreview {
	protected readonly doc = ALERT_DIALOG_DOC;
}
