import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnAvatar, BrnAvatarFallback, BrnAvatarImage } from '../../../brain/avatar/brn-avatar';
import { hlm } from '../../../helpers/hlm';

export const avatarVariants = cva(
	'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-pulsar-background-color-strong align-middle',
	{
		variants: {
			size: {
				default: 'size-10 text-sm',
				sm: 'size-8 text-xs',
				lg: 'size-12 text-base',
				xl: 'size-16 text-lg',
			},
			shape: {
				circle: 'rounded-full',
				square: 'rounded-pulsar-default',
			},
		},
		defaultVariants: {
			size: 'default',
			shape: 'circle',
		},
	},
);

export type AvatarVariants = VariantProps<typeof avatarVariants>;

/**
 * A person or thing's picture, with a stand-in for when there is not one.
 *
 * Give the host an accessible name — usually `role="img"` with an `aria-label`, or a visually
 * hidden name nearby. The initials inside are a visual shorthand, not a name: "DB" read aloud
 * tells nobody who this is.
 */
@Directive({
	selector: '[hlmAvatar]',
	exportAs: 'hlmAvatar',
	hostDirectives: [BrnAvatar],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAvatar {
	public readonly size = input<AvatarVariants['size']>('default');
	public readonly shape = input<AvatarVariants['shape']>('circle');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(avatarVariants({ size: this.size(), shape: this.shape() }), this.userClass()),
	);
}

/** The image itself. */
@Directive({
	selector: 'img[hlmAvatarImage]',
	exportAs: 'hlmAvatarImage',
	hostDirectives: [{ directive: BrnAvatarImage, inputs: ['src'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmAvatarImage {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('size-full object-cover', this.userClass()));
}

/**
 * The stand-in. Usually initials, but an icon works just as well.
 *
 * It is `aria-hidden`, because it is a visual placeholder for a picture and the avatar as a
 * whole is what carries the name.
 */
@Directive({
	selector: '[hlmAvatarFallback]',
	exportAs: 'hlmAvatarFallback',
	hostDirectives: [BrnAvatarFallback],
	host: {
		'aria-hidden': 'true',
		'[class]': 'computedClass()',
	},
})
export class HlmAvatarFallback {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex size-full select-none items-center justify-center font-medium text-pulsar-text-color-subtle uppercase',
			this.userClass(),
		),
	);
}
