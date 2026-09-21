import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * The trail back up the hierarchy.
 *
 * Shell-only: a breadcrumb is a list of links, and the semantics that matter come from the
 * elements themselves — `<nav>`, `<ol>`, `<a>`, and `aria-current` on the last one. There is
 * no behaviour to put in a headless layer.
 *
 * Apply it to a `<nav>`; it names itself "Breadcrumb", which is what distinguishes it from the
 * other navigation landmarks on a page.
 */
@Directive({
	selector: 'nav[hlmBreadcrumb]',
	exportAs: 'hlmBreadcrumb',
	host: {
		'[attr.aria-label]': 'label()',
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumb {
	public readonly label = input('Breadcrumb');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('block', this.userClass()));
}

/**
 * The list. An ordered list, because the order is the meaning — it says which page contains
 * which.
 */
@Directive({
	selector: 'ol[hlmBreadcrumbList]',
	exportAs: 'hlmBreadcrumbList',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbList {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			'm-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm text-pulsar-text-color-subtle',
			this.userClass(),
		),
	);
}

/** One step in the trail. */
@Directive({
	selector: 'li[hlmBreadcrumbItem]',
	exportAs: 'hlmBreadcrumbItem',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('inline-flex items-center gap-1.5', this.userClass()));
}

/** A link to an ancestor page. */
@Directive({
	selector: 'a[hlmBreadcrumbLink]',
	exportAs: 'hlmBreadcrumbLink',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbLink {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'rounded-pulsar-default text-pulsar-text-color-subtle no-underline',
				'hover:text-pulsar-text-color-default hover:underline',
				FOCUS_OUTLINE,
			].join(' '),
			this.userClass(),
		),
	);
}

/**
 * The page you are on.
 *
 * Not a link, because linking to where you already are is a dead end, and it carries
 * `aria-current="page"` so assistive tech can say which of the trail is the destination.
 */
@Directive({
	selector: '[hlmBreadcrumbPage]',
	exportAs: 'hlmBreadcrumbPage',
	host: {
		'aria-current': 'page',
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbPage {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('font-medium text-pulsar-text-color-strong', this.userClass()),
	);
}

/**
 * The mark between steps.
 *
 * Presentational and `aria-hidden`: the separator is a drawing, and the list structure already
 * tells assistive tech where one step ends and the next begins. Announcing a slash between
 * every pair is noise.
 */
@Directive({
	selector: '[hlmBreadcrumbSeparator]',
	exportAs: 'hlmBreadcrumbSeparator',
	host: {
		'aria-hidden': 'true',
		role: 'presentation',
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbSeparator {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('select-none text-pulsar-text-color-subtle', this.userClass()),
	);
}

/**
 * Stands in for steps that have been left out of a long trail.
 *
 * It has an accessible name rather than being hidden, because "more pages" is real
 * information — a trail that silently skips its middle misrepresents the hierarchy.
 */
@Directive({
	selector: '[hlmBreadcrumbEllipsis]',
	exportAs: 'hlmBreadcrumbEllipsis',
	host: {
		role: 'presentation',
		'[class]': 'computedClass()',
	},
})
export class HlmBreadcrumbEllipsis {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('inline-flex select-none items-center text-pulsar-text-color-subtle', this.userClass()),
	);
}
