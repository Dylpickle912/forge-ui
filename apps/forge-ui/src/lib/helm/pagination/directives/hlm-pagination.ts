import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnPagination } from '../../../brain/pagination/brn-pagination';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * The pagination control.
 *
 * Apply it to a `<nav>` and give it a label — a page full of paginated tables needs to be able
 * to tell one of these from another.
 */
@Directive({
	selector: '[hlmPagination]',
	exportAs: 'hlmPagination',
	hostDirectives: [
		{
			directive: BrnPagination,
			inputs: ['page', 'total', 'siblings'],
			outputs: ['pageChange', 'changed'],
		},
	],
	host: {
		'[attr.aria-label]': 'label()',
		'[class]': 'computedClass()',
	},
})
export class HlmPagination {
	public readonly label = input('Pagination');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('flex w-full justify-center', this.userClass()));
}

/** The row of numbers. An ordered list, because the order is the meaning. */
@Directive({
	selector: '[hlmPaginationList]',
	exportAs: 'hlmPaginationList',
	host: { '[class]': 'computedClass()' },
})
export class HlmPaginationList {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('m-0 flex list-none items-center gap-1 p-0', this.userClass()),
	);
}

/**
 * One page number, or a previous/next control.
 *
 * Works on a `<button>` or an `<a>`, so pages can stay real URLs — middle-clicking a page
 * number is something people do, and a control built only from buttons takes that away.
 *
 * The current page carries `aria-current="page"`, which is what lets a screen reader say
 * where it is rather than reading twelve numbers with no anchor.
 */
@Directive({
	selector: '[hlmPaginationLink]',
	exportAs: 'hlmPaginationLink',
	host: {
		'[attr.aria-current]': 'active() ? "page" : null',
		'[attr.data-active]': 'active() || null',
		'[class]': 'computedClass()',
	},
})
export class HlmPaginationLink {
	public readonly active = input(false);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center gap-1 rounded-pulsar-default px-2',
				'border border-transparent text-sm text-pulsar-text-color-default no-underline',
				'hover:bg-pulsar-core-inverse/5',
				'data-[active]:border-pulsar-border-color-default data-[active]:bg-pulsar-background-color-subtle data-[active]:font-medium',
				'disabled:pointer-events-none disabled:opacity-40',
				'aria-disabled:pointer-events-none aria-disabled:opacity-40',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}

/**
 * The gap standing in for omitted pages.
 *
 * It keeps an accessible name rather than being hidden: "more pages" is real information, and
 * a control that silently jumps from 3 to 20 misrepresents how much is there.
 */
@Directive({
	selector: '[hlmPaginationEllipsis]',
	exportAs: 'hlmPaginationEllipsis',
	host: {
		role: 'presentation',
		'[class]': 'computedClass()',
	},
})
export class HlmPaginationEllipsis {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('inline-flex h-8 min-w-8 select-none items-center justify-center text-pulsar-text-color-subtle', this.userClass()),
	);
}
