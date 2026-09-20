import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const emptyVariants = cva('flex w-full flex-col items-center justify-center text-center', {
	variants: {
		size: {
			default: 'gap-3 px-6 py-12',
			sm: 'gap-2 px-4 py-8',
			lg: 'gap-4 px-8 py-16',
		},
		appearance: {
			plain: '',
			outline: 'rounded-pulsar-default border border-dashed border-pulsar-border-color-strong',
		},
	},
	defaultVariants: {
		size: 'default',
		appearance: 'plain',
	},
});

export type EmptyVariants = VariantProps<typeof emptyVariants>;

/**
 * The state a list or page is in when there is nothing to show.
 *
 * Worth distinguishing three cases the same component covers, because they want different
 * words: nothing exists yet (say how to make the first one), nothing matched a filter (say
 * what to change), or something failed (say what went wrong). Only the first is really
 * "empty"; the other two are results, and telling a user "No projects" when their search
 * simply missed is misleading.
 *
 * No role and no live region. An empty state that replaces a list after a search should be
 * announced by whatever owns that search — a region this component cannot see.
 */
@Directive({
	selector: '[hlmEmpty]',
	exportAs: 'hlmEmpty',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmEmpty {
	public readonly size = input<EmptyVariants['size']>('default');
	public readonly appearance = input<EmptyVariants['appearance']>('plain');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(emptyVariants({ size: this.size(), appearance: this.appearance() }), this.userClass()),
	);
}

/**
 * The illustration or icon above the text.
 *
 * `aria-hidden`, because it is decoration — the headline says what is going on.
 */
@Directive({
	selector: '[hlmEmptyMedia]',
	exportAs: 'hlmEmptyMedia',
	host: {
		'aria-hidden': 'true',
		'[class]': 'computedClass()',
	},
})
export class HlmEmptyMedia {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'flex size-10 items-center justify-center rounded-full bg-pulsar-background-color-subtle text-lg text-pulsar-text-color-subtle',
			this.userClass(),
		),
	);
}

/** The headline. Put it on a real heading at the level your page calls for. */
@Directive({
	selector: '[hlmEmptyTitle]',
	exportAs: 'hlmEmptyTitle',
	host: { '[class]': 'computedClass()' },
})
export class HlmEmptyTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 text-[15px] font-medium text-pulsar-text-color-strong', this.userClass()),
	);
}

/** The explanation under it. */
@Directive({
	selector: '[hlmEmptyDescription]',
	exportAs: 'hlmEmptyDescription',
	host: { '[class]': 'computedClass()' },
})
export class HlmEmptyDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 max-w-[36ch] text-sm text-pulsar-text-color-subtle', this.userClass()),
	);
}

/** The action that fills the emptiness. */
@Directive({
	selector: '[hlmEmptyActions]',
	exportAs: 'hlmEmptyActions',
	host: { '[class]': 'computedClass()' },
})
export class HlmEmptyActions {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('mt-1 flex flex-wrap items-center justify-center gap-2', this.userClass()),
	);
}
