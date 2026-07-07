import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const inputGroupAddonVariants = cva(
	'forge-input-group-addon flex cursor-text items-center justify-center select-none',
	{
		variants: {
			align: {
				'inline-start': 'forge-input-group-addon-align-inline-start order-first',
				'inline-end': 'forge-input-group-addon-align-inline-end order-last',
				'block-start': 'forge-input-group-addon-align-block-start order-first w-full justify-start',
				'block-end': 'forge-input-group-addon-align-block-end order-last w-full justify-start',
			},
		},
		defaultVariants: {
			align: 'inline-start',
		},
	},
);

type InputGroupAddonVariants = VariantProps<typeof inputGroupAddonVariants>;

@Directive({
	selector: '[frgInputGroupAddon],frg-input-group-addon',
	host: {
		role: 'group',
		'data-slot': 'input-group-addon',
		'[attr.data-align]': 'align()',
	},
})
export class FrgInputGroupAddon {
	public readonly align = input<InputGroupAddonVariants['align']>('inline-start');

	constructor() {
		classes(() => inputGroupAddonVariants({ align: this.align() }));
	}
}
