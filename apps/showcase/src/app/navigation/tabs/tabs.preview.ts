import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TABS_DOC } from './tabs.api';

/**
 * Routed page for Tabs. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `tabs-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-tabs-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TabsPreview {
	protected readonly doc = TABS_DOC;
}
