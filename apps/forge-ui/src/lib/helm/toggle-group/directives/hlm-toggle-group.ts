import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnToggleGroup } from '../../../brain/toggle-group/brn-toggle-group';
import { hlm } from '../../../helpers/hlm';

export const toggleGroupVariants = cva('inline-flex', {
	variants: {
		orientation: {
			horizontal: 'flex-row',
			vertical: 'flex-col',
		},
		appearance: {
			/** Separate buttons with a gap between them. */
			loose: 'gap-1',
			/**
			 * Welded into one segmented control: the shared borders collapse and only the outer
			 * corners round, so the set reads as a single object.
			 */
			joined: [
				'gap-0 rounded-pulsar-default border border-pulsar-border-color-default',
				'[&>*]:rounded-none [&>*]:border-0',
				'[&>*:not(:last-child)]:border-e [&>*:not(:last-child)]:border-pulsar-border-color-default',
			].join(' '),
		},
	},
	compoundVariants: [
		{
			appearance: 'joined',
			orientation: 'vertical',
			class: '[&>*:not(:last-child)]:border-e-0 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-pulsar-border-color-default',
		},
	],
	defaultVariants: {
		orientation: 'horizontal',
		appearance: 'loose',
	},
});

export type ToggleGroupVariants = VariantProps<typeof toggleGroupVariants>;

/**
 * Styled toggle group. `type="single"` behaves like a radio group of buttons; `type="multiple"`
 * like a set of checkboxes.
 *
 * Give it an accessible name with `aria-label` or `aria-labelledby` — the buttons only name
 * themselves.
 */
@Directive({
	selector: '[hlmToggleGroup]',
	exportAs: 'hlmToggleGroup',
	hostDirectives: [
		{
			directive: BrnToggleGroup,
			inputs: ['type', 'value', 'disabled'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmToggleGroup {
	public readonly orientation = input<ToggleGroupVariants['orientation']>('horizontal');
	public readonly appearance = input<ToggleGroupVariants['appearance']>('loose');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			toggleGroupVariants({ orientation: this.orientation(), appearance: this.appearance() }),
			this.userClass(),
		),
	);
}
