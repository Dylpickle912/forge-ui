import { Directive, inject } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { FrgCarousel } from './frg-carousel';

@Directive({
	selector: '[frgCarouselItem],frg-carousel-item',
	host: {
		'data-slot': 'carousel-item',
		role: 'group',
		'aria-roledescription': 'slide',
	},
})
export class FrgCarouselItem {
	private readonly _orientation = inject(FrgCarousel).orientation;

	constructor() {
		classes(() => ['min-w-0 shrink-0 grow-0 basis-full', this._orientation() === 'horizontal' ? 'pl-4' : 'pt-4']);
	}
}
