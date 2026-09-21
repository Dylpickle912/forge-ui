import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const badgeVariants = cva(
	'inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-pulsar-default border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap',
	{
		variants: {
			appearance: {
				/** Filled: for a count or a state that should be noticed at a glance. */
				flat: 'border-transparent',
				/** Tinted: the quieter default, for a label sitting beside other text. */
				subtle: '',
				outline: 'bg-transparent',
			},
			color: {
				default: '',
				primary: '',
				success: '',
				error: '',
				warning: '',
				info: '',
			},
		},
		compoundVariants: [
			{ appearance: 'flat', color: 'default', class: 'bg-pulsar-background-color-strong text-pulsar-text-color-default' },
			{ appearance: 'flat', color: 'primary', class: 'bg-pulsar-primary text-pulsar-primary-background-text' },
			{ appearance: 'flat', color: 'success', class: 'bg-pulsar-success text-pulsar-success-background-text' },
			{ appearance: 'flat', color: 'error', class: 'bg-pulsar-error text-pulsar-error-background-text' },
			{ appearance: 'flat', color: 'warning', class: 'bg-pulsar-warning text-pulsar-warning-background-text' },
			{ appearance: 'flat', color: 'info', class: 'bg-pulsar-info text-pulsar-info-background-text' },

			{ appearance: 'subtle', color: 'default', class: 'border-pulsar-border-color-subtle bg-pulsar-background-color-subtle text-pulsar-text-color-default' },
			{ appearance: 'subtle', color: 'primary', class: 'border-transparent bg-pulsar-primary-background-transparent text-pulsar-primary-text' },
			{ appearance: 'subtle', color: 'success', class: 'border-transparent bg-pulsar-success-background-transparent text-pulsar-success-text' },
			{ appearance: 'subtle', color: 'error', class: 'border-transparent bg-pulsar-error-background-transparent text-pulsar-error-text' },
			{ appearance: 'subtle', color: 'warning', class: 'border-transparent bg-pulsar-warning-background-transparent text-pulsar-warning-text' },
			{ appearance: 'subtle', color: 'info', class: 'border-transparent bg-pulsar-info-background-transparent text-pulsar-info-text' },

			{ appearance: 'outline', color: 'default', class: 'border-pulsar-border-color-default text-pulsar-text-color-default' },
			{ appearance: 'outline', color: 'primary', class: 'border-pulsar-primary text-pulsar-primary-text' },
			{ appearance: 'outline', color: 'success', class: 'border-pulsar-success-text text-pulsar-success-text' },
			{ appearance: 'outline', color: 'error', class: 'border-pulsar-error-text text-pulsar-error-text' },
			{ appearance: 'outline', color: 'warning', class: 'border-pulsar-warning-text text-pulsar-warning-text' },
			{ appearance: 'outline', color: 'info', class: 'border-pulsar-info-text text-pulsar-info-text' },
		],
		defaultVariants: {
			appearance: 'subtle',
			color: 'default',
		},
	},
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

/**
 * A small status or count marker.
 *
 * Presentational, and it stays that way: a badge carries no role and no live region. Colour
 * alone never says what a badge means, so the word inside has to — "Failed", not a red dot —
 * and a count needs context beside it, since "3" on its own is not information.
 *
 * When the number changes in response to something happening elsewhere, put the announcement
 * on a live region you control rather than on the badge; a badge that announces itself every
 * time a counter ticks is worse than one that says nothing.
 */
@Directive({
	selector: '[hlmBadge]',
	exportAs: 'hlmBadge',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmBadge {
	public readonly appearance = input<BadgeVariants['appearance']>('subtle');
	public readonly color = input<BadgeVariants['color']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(badgeVariants({ appearance: this.appearance(), color: this.color() }), this.userClass()),
	);
}
