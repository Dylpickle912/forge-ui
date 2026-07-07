import { Directive, input } from '@angular/core';
import { OreTabsList } from '@forge-ui/ore/tabs';
import { classes } from '@forge-ui/frg/utils';
import { type VariantProps, cva } from 'class-variance-authority';

export const listVariants = cva(
	'forge-tabs-list group/tabs-list text-muted-foreground inline-flex w-fit items-center justify-center group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col',
	{
		variants: {
			variant: {
				default: 'bg-muted',
				line: 'gap-1 bg-transparent',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
);
type ListVariants = VariantProps<typeof listVariants>;

@Directive({
	selector: '[frgTabsList],frg-tabs-list',
	hostDirectives: [OreTabsList],
	host: {
		'data-slot': 'tabs-list',
		'[attr.data-variant]': 'variant()',
	},
})
export class FrgTabsList {
	public readonly variant = input<ListVariants['variant']>('default');

	constructor() {
		classes(() => listVariants({ variant: this.variant() }));
	}
}
