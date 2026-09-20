import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { ALERT_DOC } from './alert.api';
import { AlertBasicExample } from './alert-basic.example';
import { AlertLiveExample } from './alert-live.example';

/** Routed page for Alert: the examples here, then everything from `alert.api.ts`. */
@Component({
	selector: 'app-alert-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, AlertBasicExample, AlertLiveExample],
	template: `
		<docs-page [doc]="doc">
			<app-alert-basic-example />

			<docs-section heading="when it appears, it gets a role">
				<app-alert-live-example />
			</docs-section>
		</docs-page>
	`,
})
export class AlertPreview {
	protected readonly doc = ALERT_DOC;
}
