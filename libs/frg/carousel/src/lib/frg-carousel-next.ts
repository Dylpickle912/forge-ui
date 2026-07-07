import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { FrgButton, provideOreButtonConfig } from '@forge-ui/frg/button';
import { frg } from '@forge-ui/frg/utils';
import { FrgCarousel } from './frg-carousel';

@Component({
	selector: 'button[frg-carousel-next], button[frgCarouselNext]',
	imports: [NgIcon],
	providers: [provideIcons({ lucideArrowRight }), provideOreButtonConfig({ variant: 'outline', size: 'icon-sm' })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: FrgButton, inputs: ['variant', 'size'] }],
	host: {
		'data-slot': 'carousel-next',
		'[disabled]': 'isDisabled()',
		'(click)': '_carousel.scrollNext()',
	},
	template: `
		<ng-icon name="lucideArrowRight" class="rtl:rotate-180" />
		<span class="sr-only">Next slide</span>
	`,
})
export class FrgCarouselNext {
	private readonly _button = inject(FrgButton);
	protected readonly _carousel = inject(FrgCarousel);
	private readonly _computedClass = computed(() =>
		frg(
			'forge-carousel-next absolute h-8 w-8',
			this._carousel.orientation() === 'horizontal'
				? '-end-12 top-1/2 -translate-y-1/2'
				: '-bottom-12 left-1/2 -translate-x-1/2 rotate-90',
		),
	);
	protected readonly isDisabled = () => !this._carousel.canScrollNext();

	constructor() {
		effect(() => {
			const computedClass = this._computedClass();

			untracked(() => this._button.setClass(computedClass));
		});
	}
}
