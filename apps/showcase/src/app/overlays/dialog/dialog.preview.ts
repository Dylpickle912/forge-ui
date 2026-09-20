import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { DIALOG_DOC } from './dialog.api';
import { DialogBasicExample } from './dialog-basic.example';
import { DialogDismissalExample } from './dialog-dismissal.example';

/** Routed page for Dialog: the examples in this directory, then everything from `dialog.api.ts`. */
@Component({
	selector: 'app-dialog-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, DialogBasicExample, DialogDismissalExample],
	template: `
		<docs-page [doc]="doc">
			<app-dialog-basic-example />

			<docs-section heading="dismissal">
				<app-dialog-dismissal-example />
			</docs-section>
		</docs-page>
	`,
})
export class DialogPreview {
	protected readonly doc = DIALOG_DOC;
}
