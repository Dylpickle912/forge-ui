import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const badgeVariants = cva(
	'inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-forge-default border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap',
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
			{ appearance: 'flat', color: 'default', class: 'bg-forge-background-color-strong text-forge-text-color-default' },
			{ appearance: 'flat', color: 'primary', class: 'bg-forge-primary text-forge-primary-background-text' },
			{ appearance: 'flat', color: 'success', class: 'bg-forge-success text-forge-success-background-text' },
			{ appearance: 'flat', color: 'error', class: 'bg-forge-error text-forge-error-background-text' },
			{ appearance: 'flat', color: 'warning', class: 'bg-forge-warning text-forge-warning-background-text' },
			{ appearance: 'flat', color: 'info', class: 'bg-forge-info text-forge-info-background-text' },

			{ appearance: 'subtle', color: 'default', class: 'border-forge-border-color-subtle bg-forge-background-color-subtle text-forge-text-color-default' },
			{ appearance: 'subtle', color: 'primary', class: 'border-transparent bg-forge-primary-background-transparent text-forge-primary-text' },
			{ appearance: 'subtle', color: 'success', class: 'border-transparent bg-forge-success-background-transparent text-forge-success-text' },
			{ appearance: 'subtle', color: 'error', class: 'border-transparent bg-forge-error-background-transparent text-forge-error-text' },
			{ appearance: 'subtle', color: 'warning', class: 'border-transparent bg-forge-warning-background-transparent text-forge-warning-text' },
			{ appearance: 'subtle', color: 'info', class: 'border-transparent bg-forge-info-background-transparent text-forge-info-text' },

			{ appearance: 'outline', color: 'default', class: 'border-forge-border-color-default text-forge-text-color-default' },
			{ appearance: 'outline', color: 'primary', class: 'border-forge-primary text-forge-primary-text' },
			{ appearance: 'outline', color: 'success', class: 'border-forge-success-text text-forge-success-text' },
			{ appearance: 'outline', color: 'error', class: 'border-forge-error-text text-forge-error-text' },
			{ appearance: 'outline', color: 'warning', class: 'border-forge-warning-text text-forge-warning-text' },
			{ appearance: 'outline', color: 'info', class: 'border-forge-info-text text-forge-info-text' },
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
