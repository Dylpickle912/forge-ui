import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const itemVariants = cva('flex w-full items-center gap-3 text-start', {
	variants: {
		appearance: {
			plain: '',
			outline: 'rounded-pulsar-default border border-pulsar-border-color-subtle',
			/** Separated by rules rather than boxes, for a dense list. */
			divided: 'border-b border-pulsar-border-color-subtle last:border-b-0',
		},
		size: {
			default: 'px-3 py-2.5 text-sm',
			sm: 'px-2.5 py-2 text-xs',
			lg: 'px-4 py-3 text-base',
		},
		interactive: {
			true: ['cursor-pointer hover:bg-pulsar-core-inverse/5', FOCUS_OUTLINE].join(' '),
			false: '',
		},
	},
	defaultVariants: {
		appearance: 'plain',
		size: 'default',
		interactive: false,
	},
});

export type ItemVariants = VariantProps<typeof itemVariants>;

/**
 * One row in a list: leading media, a title and description, and a trailing action, aligned
 * across siblings.
 *
 * `interactive` is styling only — it adds the hover and focus treatment but does not make the
 * element clickable. Put the directive on a `<button>` or an `<a>` when the row really is one
 * thing you can activate, so the semantics come from the element rather than from a role
 * bolted onto a div.
 *
 * When only part of the row is actionable — a title link with a menu button at the end — leave
 * `interactive` off and let those children be the controls. A row that is both a button and
 * contains a button is a row with a button inside a button.
 */
@Directive({
	selector: '[hlmItem]',
	exportAs: 'hlmItem',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmItem {
	public readonly appearance = input<ItemVariants['appearance']>('plain');
	public readonly size = input<ItemVariants['size']>('default');
	public readonly interactive = input<ItemVariants['interactive']>(false);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			itemVariants({
				appearance: this.appearance(),
				size: this.size(),
				interactive: this.interactive(),
			}),
			this.userClass(),
		),
	);
}

/** Leading media — an avatar, an icon, a thumbnail. */
@Directive({
	selector: '[hlmItemMedia]',
	exportAs: 'hlmItemMedia',
	host: { '[class]': 'computedClass()' },
})
export class HlmItemMedia {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex shrink-0 items-center justify-center text-pulsar-text-color-subtle', this.userClass()),
	);
}

/**
 * The text column.
 *
 * `min-w-0` so a long title truncates instead of pushing the trailing action off the row — the
 * flex default of `min-width: auto` is what makes that happen, and it is the usual reason a
 * list row overflows.
 */
@Directive({
	selector: '[hlmItemContent]',
	exportAs: 'hlmItemContent',
	host: { '[class]': 'computedClass()' },
})
export class HlmItemContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex min-w-0 flex-1 flex-col gap-0.5', this.userClass()),
	);
}

/** The row's title. */
@Directive({
	selector: '[hlmItemTitle]',
	exportAs: 'hlmItemTitle',
	host: { '[class]': 'computedClass()' },
})
export class HlmItemTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 truncate font-medium text-pulsar-text-color-strong', this.userClass()),
	);
}

/** The supporting line under the title. */
@Directive({
	selector: '[hlmItemDescription]',
	exportAs: 'hlmItemDescription',
	host: { '[class]': 'computedClass()' },
})
export class HlmItemDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 truncate text-xs text-pulsar-text-color-subtle', this.userClass()),
	);
}

/** Trailing content — a badge, a timestamp, a menu button. */
@Directive({
	selector: '[hlmItemActions]',
	exportAs: 'hlmItemActions',
	host: { '[class]': 'computedClass()' },
})
export class HlmItemActions {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('flex shrink-0 items-center gap-2', this.userClass()),
	);
}
