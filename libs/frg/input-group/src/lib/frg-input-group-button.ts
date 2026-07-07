import { Directive, input } from '@angular/core';
import { FrgButton, provideOreButtonConfig } from '@forge-ui/frg/button';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const inputGroupAddonVariants = cva('forge-input-group-button flex items-center shadow-none', {
	variants: {
		size: {
			xs: 'forge-input-group-button-size-xs',
			sm: 'forge-input-group-button-size-sm',
			'icon-xs': 'forge-input-group-button-size-icon-xs',
			'icon-sm': 'forge-input-group-button-size-icon-sm',
		},
	},
	defaultVariants: {
		size: 'xs',
	},
});

type InputGroupAddonVariants = VariantProps<typeof inputGroupAddonVariants>;

@Directive({
	selector: 'button[frgInputGroupButton]',
	providers: [
		provideOreButtonConfig({
			variant: 'ghost',
		}),
	],
	hostDirectives: [
		{
			directive: FrgButton,
			inputs: ['variant'],
		},
	],
	host: {
		'[attr.data-size]': 'size()',
		'[type]': 'type()',
	},
})
export class FrgInputGroupButton {
	public readonly size = input<InputGroupAddonVariants['size']>('xs');
	public readonly type = input<'button' | 'submit' | 'reset'>('button');

	constructor() {
		classes(() => inputGroupAddonVariants({ size: this.size() }));
	}
}
