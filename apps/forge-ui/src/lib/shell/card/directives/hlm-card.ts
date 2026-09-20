import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const cardVariants = cva('flex flex-col rounded-pulsar-default bg-pulsar-background-color-default', {
	variants: {
		appearance: {
			outline: 'border border-pulsar-border-color-subtle',
			raised: 'border border-pulsar-border-color-subtle shadow-sm',
			ghost: '',
		},
		padding: {
			default: 'gap-4 p-5',
			sm: 'gap-3 p-4',
			lg: 'gap-5 p-6',
			/** For a card whose sections set their own padding, or that holds a full-bleed image. */
			none: 'gap-0 p-0',
		},
	},
	defaultVariants: {
		appearance: 'outline',
		padding: 'default',
	},
});

export type CardVariants = VariantProps<typeof cardVariants>;

/**
 * A bordered surface for a block of related content.
 *
 * Presentational: a card has no role, because "card" is not a thing assistive tech knows
 * about. Whatever the card holds supplies the meaning — a heading, a list, an article. If a
 * card is a region worth navigating to, give it a role and a name yourself.
 */
@Directive({
	selector: '[hlmCard]',
	exportAs: 'hlmCard',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmCard {
	public readonly appearance = input<CardVariants['appearance']>('outline');
	public readonly padding = input<CardVariants['padding']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(cardVariants({ appearance: this.appearance(), padding: this.padding() }), this.userClass()),
	);
}

/** Title and description at the top. */
@Directive({
	selector: '[hlmCardHeader]',
	exportAs: 'hlmCardHeader',
	host: { '[class]': 'computedClass()' },
})
export class HlmCardHeader {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('flex flex-col gap-1', this.userClass()));
}

/**
 * The card's title.
 *
 * Apply it to a real heading at the level your page outline calls for. It deliberately does
 * not render one for you — a card cannot know whether it is an h2 or an h4, and a page full of
 * cards that all guessed the same level has a broken outline.
 */
@Directive({
	selector: '[hlmCardTitle]',
	exportAs: 'hlmCardTitle',
	host: { '[class]': 'computedClass()' },
})
export class HlmCardTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 text-[15px] leading-tight font-medium text-pulsar-text-color-strong', this.userClass()),
	);
}

/** The supporting line under the title. */
@Directive({
	selector: '[hlmCardDescription]',
	exportAs: 'hlmCardDescription',
	host: { '[class]': 'computedClass()' },
})
export class HlmCardDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 text-sm text-pulsar-text-color-subtle', this.userClass()),
	);
}

/** The body. */
@Directive({
	selector: '[hlmCardContent]',
	exportAs: 'hlmCardContent',
	host: { '[class]': 'computedClass()' },
})
export class HlmCardContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('text-sm text-pulsar-text-color-default', this.userClass()),
	);
}

/** Actions at the bottom, pushed to the end of the card. */
@Directive({
	selector: '[hlmCardFooter]',
	exportAs: 'hlmCardFooter',
	host: { '[class]': 'computedClass()' },
})
export class HlmCardFooter {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('mt-auto flex flex-wrap items-center gap-2', this.userClass()),
	);
}
