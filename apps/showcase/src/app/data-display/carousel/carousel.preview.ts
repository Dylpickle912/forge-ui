import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CAROUSEL_DOC } from './carousel.api';
import { CarouselBasicExample } from './carousel-basic.example';

/** Routed page for Carousel: the example here, then everything from `carousel.api.ts`. */
@Component({
	selector: 'app-carousel-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, CarouselBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-carousel-basic-example />
		</docs-page>
	`,
})
export class CarouselPreview {
	protected readonly doc = CAROUSEL_DOC;
}
