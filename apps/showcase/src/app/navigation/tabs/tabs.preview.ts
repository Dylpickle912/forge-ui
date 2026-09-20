import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TABS_DOC } from './tabs.api';
import { TabsBasicExample } from './tabs-basic.example';
import { TabsModesExample } from './tabs-modes.example';

/** Routed page for Tabs: the examples here, then everything from `tabs.api.ts`. */
@Component({
	selector: 'app-tabs-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, TabsBasicExample, TabsModesExample],
	template: `
		<docs-page [doc]="doc">
			<app-tabs-basic-example />

			<docs-section heading="activation & orientation">
				<app-tabs-modes-example />
			</docs-section>
		</docs-page>
	`,
})
export class TabsPreview {
	protected readonly doc = TABS_DOC;
}
