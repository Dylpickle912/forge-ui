import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { injectFrgItemMediaConfig } from './frg-item-token';

const itemMediaVariants = cva(
	'forge-item-media flex shrink-0 items-center justify-center [&_ng-icon]:pointer-events-none',
	{
		variants: {
			variant: {
				default: 'forge-item-media-variant-default',
				icon: 'forge-item-media-variant-icon',
				image: 'forge-item-media-variant-image',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
);
export type ItemMediaVariants = VariantProps<typeof itemMediaVariants>;

@Directive({
	selector: '[frgItemMedia],frg-item-media',
	host: {
		'data-slot': 'item-media',
		'[attr.data-variant]': 'variant()',
	},
})
export class FrgItemMedia {
	private readonly _config = injectFrgItemMediaConfig();
	public readonly variant = input<ItemMediaVariants['variant']>(this._config.variant);

	constructor() {
		classes(() => itemMediaVariants({ variant: this.variant() }));
	}
}
