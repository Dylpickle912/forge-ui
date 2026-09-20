import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ALERT_DOC } from './alert.api';

/**
 * Routed page for Alert. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `alert-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-alert-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class AlertPreview {
	protected readonly doc = ALERT_DOC;
}
