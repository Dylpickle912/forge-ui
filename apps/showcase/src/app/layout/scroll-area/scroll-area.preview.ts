import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SCROLL_AREA_DOC } from './scroll-area.api';
import { ScrollAreaBasicExample } from './scroll-area-basic.example';

/** Routed page for Scroll Area: the example here, then everything from `scroll-area.api.ts`. */
@Component({
	selector: 'app-scroll-area-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, ScrollAreaBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-scroll-area-basic-example />
		</docs-page>
	`,
})
export class ScrollAreaPreview {
	protected readonly doc = SCROLL_AREA_DOC;
}
