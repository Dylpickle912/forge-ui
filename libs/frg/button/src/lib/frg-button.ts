import { Directive, input, signal } from '@angular/core';
import { OreButton } from '@forge-ui/ore/button';
import { classes } from '@forge-ui/frg/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ClassValue } from 'clsx';
import { injectOreButtonConfig } from './frg-button.token';

export const buttonVariants = cva(
	'forge-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
	{
		variants: {
			variant: {
				default: 'forge-button-variant-default',
				outline: 'forge-button-variant-outline',
				secondary: 'forge-button-variant-secondary',
				ghost: 'forge-button-variant-ghost',
				destructive: 'forge-button-variant-destructive',
				link: 'forge-button-variant-link',
			},
			size: {
				default: 'forge-button-size-default',
				xs: 'forge-button-size-xs',
				sm: 'forge-button-size-sm',
				lg: 'forge-button-size-lg',
				icon: 'forge-button-size-icon',
				'icon-xs': 'forge-button-size-icon-xs',
				'icon-sm': 'forge-button-size-icon-sm',
				'icon-lg': 'forge-button-size-icon-lg',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

@Directive({
	selector: 'button[frgBtn], a[frgBtn]',
	exportAs: 'frgBtn',
	hostDirectives: [{ directive: OreButton, inputs: ['disabled'] }],
	host: { 'data-slot': 'button' },
})
export class FrgButton {
	private readonly _config = injectOreButtonConfig();

	private readonly _additionalClasses = signal<ClassValue>('');

	public readonly variant = input<ButtonVariants['variant']>(this._config.variant);

	public readonly size = input<ButtonVariants['size']>(this._config.size);

	constructor() {
		classes(() => [buttonVariants({ variant: this.variant(), size: this.size() }), this._additionalClasses()]);
	}

	setClass(classes: string): void {
		this._additionalClasses.set(classes);
	}
}
