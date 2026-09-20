import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { MENU_DOC } from './menu.api';
import { MenuBasicExample } from './menu-basic.example';
import { MenuKeepOpenExample } from './menu-keep-open.example';

/** Routed page for Menu: the examples here, then everything from `menu.api.ts`. */
@Component({
	selector: 'app-menu-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, MenuBasicExample, MenuKeepOpenExample],
	template: `
		<docs-page [doc]="doc">
			<app-menu-basic-example />

			<docs-section heading="staying open">
				<app-menu-keep-open-example />
			</docs-section>
		</docs-page>
	`,
})
export class MenuPreview {
	protected readonly doc = MENU_DOC;
}
