import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { injectFrgItemConfig } from './frg-item-token';

const itemVariants = cva(
	'forge-item group/item focus-visible:border-ring focus-visible:ring-ring/50 flex w-full flex-wrap items-center transition-colors duration-100 outline-none focus-visible:ring-[3px] [a]:transition-colors',
	{
		variants: {
			variant: {
				default: 'forge-item-variant-default',
				outline: 'forge-item-variant-outline',
				muted: 'forge-item-variant-muted',
			},
			size: {
				default: 'forge-item-size-default',
				sm: 'forge-item-size-sm',
				xs: 'forge-item-size-xs',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

export type ItemVariants = VariantProps<typeof itemVariants>;

@Directive({
	selector: '[frgItem],frg-item',
	host: {
		'data-slot': 'item',
		'[attr.data-variant]': 'variant()',
		'[attr.data-size]': 'size()',
	},
})
export class FrgItem {
	private readonly _config = injectFrgItemConfig();
	public readonly variant = input<ItemVariants['variant']>(this._config.variant);
	public readonly size = input<ItemVariants['size']>(this._config.size);

	constructor() {
		classes(() => itemVariants({ variant: this.variant(), size: this.size() }));
	}
}
