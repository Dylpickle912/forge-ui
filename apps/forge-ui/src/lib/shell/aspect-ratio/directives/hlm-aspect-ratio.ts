import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

/**
 * Holds its content at a fixed width-to-height ratio.
 *
 * Built on the CSS `aspect-ratio` property rather than the old padding-top trick. The padding
 * hack needs a wrapper and an absolutely positioned child, which means the content cannot
 * size anything around it; `aspect-ratio` is just a property on one element.
 *
 * The point of it is reserving the space before the content arrives. An image that loads into
 * an unsized box shoves the rest of the page down as it appears, and that reflow is what this
 * prevents — so it is worth using even when you know the dimensions.
 */
@Directive({
	selector: '[hlmAspectRatio]',
	exportAs: 'hlmAspectRatio',
	host: {
		'[style.aspect-ratio]': 'ratio()',
		'[class]': 'computedClass()',
	},
})
export class HlmAspectRatio {
	/**
	 * The ratio, as a CSS `aspect-ratio` value: `16 / 9`, `4 / 3`, `1`.
	 *
	 * A string rather than a number, so the familiar `16 / 9` can be written as it reads
	 * instead of being reduced to 1.777… by hand.
	 */
	public readonly ratio = input<string>('16 / 9', { alias: 'hlmAspectRatio' });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			// The child is stretched to fill, and overflow is clipped, so an image that does not
			// match the ratio is cropped rather than breaking the box.
			'block overflow-hidden [&>*]:size-full [&>img]:object-cover [&>video]:object-cover',
			this.userClass(),
		),
	);
}
