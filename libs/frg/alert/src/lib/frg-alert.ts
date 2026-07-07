import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const alertVariants = cva('forge-alert group/alert relative w-full', {
	variants: {
		variant: {
			default: 'forge-alert-variant-default',
			destructive: 'forge-alert-variant-destructive',
		},
	},
	defaultVariants: {
		variant: 'default',
	},
});

export type AlertVariants = VariantProps<typeof alertVariants>;

@Directive({
	selector: 'frg-alert,[frgAlert]',
	host: {
		'data-slot': 'alert',
		role: 'alert',
	},
})
export class FrgAlert {
	public readonly variant = input<AlertVariants['variant']>('default');

	constructor() {
		classes(() => alertVariants({ variant: this.variant() }));
	}
}
