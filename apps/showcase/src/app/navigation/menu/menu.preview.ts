import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { MENU_DOC } from './menu.api';

/**
 * Routed page for Menu. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `menu-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-menu-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class MenuPreview {
	protected readonly doc = MENU_DOC;
}
