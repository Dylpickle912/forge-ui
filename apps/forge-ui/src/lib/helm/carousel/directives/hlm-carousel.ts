import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnCarousel } from '../../../brain/carousel/brn-carousel';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * The scrolling track.
 *
 * Focusable, so the arrow keys reach it — a carousel that can only be advanced by clicking two
 * small buttons is one most keyboard users cannot use. The scrollbar is hidden because the
 * buttons are the affordance here, which is the one place hiding it is defensible.
 */
@Directive({
	selector: '[hlmCarousel]',
	exportAs: 'hlmCarousel',
	hostDirectives: [{ directive: BrnCarousel, inputs: ['step'], outputs: ['indexChanged'] }],
	host: {
		tabindex: '0',
		'[class]': 'computedClass()',
	},
})
export class HlmCarousel {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth',
				// The buttons are the affordance, so the bar itself is redundant here.
				'[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}

/** One slide. Snaps to the start of the viewport and refuses to shrink. */
@Directive({
	selector: '[hlmCarouselItem]',
	exportAs: 'hlmCarouselItem',
	host: {
		role: 'group',
		'aria-roledescription': 'slide',
		'[class]': 'computedClass()',
	},
})
export class HlmCarouselItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('shrink-0 snap-start', this.userClass()));
}

/** A previous or next control. */
@Directive({
	selector: 'button[hlmCarouselControl]',
	exportAs: 'hlmCarouselControl',
	host: {
		type: 'button',
		'[class]': 'computedClass()',
	},
})
export class HlmCarouselControl {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border',
				'border-pulsar-border-color-default bg-pulsar-background-color-default text-pulsar-text-color-default',
				'hover:bg-pulsar-core-inverse/5',
				'disabled:pointer-events-none disabled:opacity-40',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}
