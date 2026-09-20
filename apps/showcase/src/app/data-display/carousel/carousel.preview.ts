import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CAROUSEL_DOC } from './carousel.api';

/**
 * Routed page for Carousel. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `carousel-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-carousel-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CarouselPreview {
	protected readonly doc = CAROUSEL_DOC;
}
