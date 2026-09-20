import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { OVERVIEW_DOC } from './overview.api';
import { OverviewInstallExample } from './overview-install.example';
import { OverviewLayersExample } from './overview-layers.example';
import { OverviewLibraryIndexExample } from './overview-library-index.example';

/** Landing page for the showcase: install, the two layers, and the library index. */
@Component({
	selector: 'app-overview-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		DocsPage,
		DocsSection,
		OverviewInstallExample,
		OverviewLayersExample,
		OverviewLibraryIndexExample,
	],
	template: `
		<docs-page [doc]="doc">
			<docs-section heading="Install">
				<app-overview-install-example />
			</docs-section>

			<app-overview-layers-example />

			<docs-section heading="Library index">
				<app-overview-library-index-example />
			</docs-section>
		</docs-page>
	`,
})
export class OverviewPreview {
	protected readonly doc = OVERVIEW_DOC;
}
