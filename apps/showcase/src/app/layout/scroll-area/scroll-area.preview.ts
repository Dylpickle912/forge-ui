import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SCROLL_AREA_DOC } from './scroll-area.api';

/**
 * Routed page for Scroll Area. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `scroll-area-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-scroll-area-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ScrollAreaPreview {
	protected readonly doc = SCROLL_AREA_DOC;
}
