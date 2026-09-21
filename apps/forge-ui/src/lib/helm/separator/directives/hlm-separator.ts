import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnSeparator } from '../../../brain/separator/brn-separator';
import { hlm } from '../../../helpers/hlm';

/**
 * A rule between things.
 *
 * A vertical separator has no height of its own — it stretches to its flex parent, or takes
 * the height you give it. A horizontal one spans the width it is given.
 */
@Directive({
	selector: '[hlmSeparator]',
	exportAs: 'hlmSeparator',
	hostDirectives: [{ directive: BrnSeparator, inputs: ['orientation', 'decorative'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmSeparator {
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'shrink-0 bg-pulsar-border-color-subtle',
			this.orientation() === 'vertical' ? 'h-full w-px self-stretch' : 'h-px w-full',
			this.userClass(),
		),
	);
}
