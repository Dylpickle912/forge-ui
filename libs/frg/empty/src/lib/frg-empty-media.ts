import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { cva, VariantProps } from 'class-variance-authority';

const emptyMediaVariants = cva(
	'forge-empty-media flex shrink-0 items-center justify-center [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
	{
		variants: {
			variant: {
				default: 'forge-empty-media-default',
				icon: 'forge-empty-media-icon',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
);

export type EmptyMediaVariants = VariantProps<typeof emptyMediaVariants>;

@Directive({
	selector: '[frgEmptyMedia],frg-empty-media',
	host: {
		'data-slot': 'empty-media',
		'[attr.data-variant]': 'variant()',
	},
})
export class FrgEmptyMedia {
	public readonly variant = input<EmptyMediaVariants['variant']>();

	constructor() {
		classes(() => emptyMediaVariants({ variant: this.variant() }));
	}
}
