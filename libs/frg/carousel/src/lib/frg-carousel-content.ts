import { Directive, inject } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { FrgCarousel } from './frg-carousel';

@Directive({
	selector: '[frgCarouselContent],frg-carousel-content',
	host: {
		'data-slot': 'carousel-content',
	},
})
export class FrgCarouselContent {
	private readonly _orientation = inject(FrgCarousel).orientation;

	constructor() {
		classes(() => ['flex', this._orientation() === 'horizontal' ? '-ml-4' : '-mt-4 flex-col']);
	}
}
