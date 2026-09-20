import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const buttonGroupVariants = cva('inline-flex', {
	variants: {
		orientation: {
			horizontal: 'flex-row',
			vertical: 'flex-col',
		},
		appearance: {
			/** Separate buttons that merely sit together. */
			loose: 'gap-2',
			/**
			 * Welded into one control: the shared borders collapse to a single line and only the
			 * outer corners round, so the run reads as one object rather than three.
			 */
			joined: [
				'gap-0',
				'[&>*]:rounded-none',
				'[&>*:first-child]:rounded-s-pulsar-default',
				'[&>*:last-child]:rounded-e-pulsar-default',
				// Pull each button onto its neighbour so the touching borders overlap instead of
				// stacking into a double-width line.
				'[&>*:not(:first-child)]:-ms-px',
				// A focused or hovered button has to win the shared edge, or its outline is drawn
				// underneath the next button along.
				'[&>*:hover]:relative [&>*:focus-visible]:relative [&>*:focus-visible]:z-10',
			].join(' '),
		},
	},
	compoundVariants: [
		{
			appearance: 'joined',
			orientation: 'vertical',
			class: [
				'[&>*:first-child]:rounded-s-none [&>*:last-child]:rounded-e-none',
				'[&>*:first-child]:rounded-t-pulsar-default [&>*:last-child]:rounded-b-pulsar-default',
				'[&>*:not(:first-child)]:ms-0 [&>*:not(:first-child)]:-mt-px',
			].join(' '),
		},
	],
	defaultVariants: {
		orientation: 'horizontal',
		appearance: 'joined',
	},
});

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>;

/**
 * Joins adjacent buttons into one segmented control.
 *
 * Purely presentational — it has no state and no keyboard behaviour of its own, because the
 * buttons inside it are still ordinary buttons and each one is its own tab stop. That is the
 * difference from Toggle Group, which holds a value and is a single stop: reach for this when
 * the buttons are separate actions that happen to belong together, and for Toggle Group when
 * they are options of one setting.
 *
 * Give it `role="group"` and a label yourself when the run needs a collective name.
 */
@Directive({
	selector: '[hlmButtonGroup]',
	exportAs: 'hlmButtonGroup',
	host: {
		'[class]': 'computedClass()',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class HlmButtonGroup {
	public readonly orientation = input<ButtonGroupVariants['orientation']>('horizontal');
	public readonly appearance = input<ButtonGroupVariants['appearance']>('joined');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			buttonGroupVariants({ orientation: this.orientation(), appearance: this.appearance() }),
			this.userClass(),
		),
	);
}
