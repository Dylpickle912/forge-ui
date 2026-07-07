import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { type VariantProps, cva } from 'class-variance-authority';

const badgeVariants = cva(
	'forge-badge group/badge focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:ring-[3px] [&>ng-icon]:pointer-events-none',
	{
		variants: {
			variant: {
				default: 'forge-badge-variant-default',
				secondary: 'forge-badge-variant-secondary',
				destructive: 'forge-badge-variant-destructive',
				outline: 'forge-badge-variant-outline',
				ghost: 'forge-badge-variant-ghost',
				link: 'forge-badge-variant-link',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

@Directive({
	selector: '[frgBadge],frg-badge',
	host: {
		'data-slot': 'badge',
		'[attr.data-variant]': 'variant()',
	},
})
export class FrgBadge {
	public readonly variant = input<BadgeVariants['variant']>('default');

	constructor() {
		classes(() => badgeVariants({ variant: this.variant() }));
	}
}
