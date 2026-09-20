import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ICON_DOC } from './icon.api';

/**
 * Routed page for Icon. The element ships today; this page still needs its examples,
 * API table and guidance, so `<docs-page>` renders the scaffold notice for now.
 */
@Component({
	selector: 'app-icon-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class IconPreview {
	protected readonly doc = ICON_DOC;
}
