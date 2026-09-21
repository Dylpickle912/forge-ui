import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const scrollAreaVariants = cva('relative', {
	variants: {
		orientation: {
			vertical: 'overflow-y-auto overflow-x-hidden',
			horizontal: 'overflow-x-auto overflow-y-hidden',
			both: 'overflow-auto',
		},
	},
	defaultVariants: {
		orientation: 'vertical',
	},
});

export type ScrollAreaVariants = VariantProps<typeof scrollAreaVariants>;

/**
 * A scroll container with the library's scrollbar styling.
 *
 * Deliberately a native scroller rather than a JavaScript one with synthetic scrollbars.
 * Replacing the browser's scrolling costs momentum and rubber-banding on touch, keyboard
 * scrolling, find-in-page scrolling the match into view, and the platform's own accessibility
 * affordances — and it has to be re-fixed on every OS update. The scrollbars here are styled,
 * not reimplemented.
 *
 * The styling comes from the `::-webkit-scrollbar` rules and `scrollbar-width` already in
 * styles.css, so it matches every other scrollable surface in the app rather than making this
 * one an exception.
 *
 * Give it a height. A scroll area with no constraint has nothing to scroll.
 */
@Directive({
	selector: '[hlmScrollArea]',
	exportAs: 'hlmScrollArea',
	host: {
		'[class]': 'computedClass()',
		// Focusable so a keyboard user can scroll it. Without this, content that overflows is
		// reachable by mouse and by nothing else — Firefox does this automatically, other
		// browsers do not.
		'[attr.tabindex]': 'focusable() ? 0 : null',
		'[attr.role]': 'focusable() ? "group" : null',
	},
})
export class HlmScrollArea {
	public readonly orientation = input<ScrollAreaVariants['orientation']>('vertical');

	/**
	 * Whether the container itself takes focus so it can be scrolled by keyboard.
	 *
	 * On by default, and worth leaving on unless the content is entirely made of focusable
	 * things — in which case tabbing through them scrolls it anyway, and the extra stop is
	 * just noise.
	 */
	public readonly focusable = input(true);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			scrollAreaVariants({ orientation: this.orientation() }),
			'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-pulsar-primary',
			this.userClass(),
		),
	);
}
