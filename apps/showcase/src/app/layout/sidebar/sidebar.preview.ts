import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SIDEBAR_DOC } from './sidebar.api';

/**
 * Routed page for Sidebar. The element ships today; this page still needs its examples,
 * API table and guidance, so `<docs-page>` renders the scaffold notice for now.
 */
@Component({
	selector: 'app-sidebar-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class SidebarPreview {
	protected readonly doc = SIDEBAR_DOC;
}
