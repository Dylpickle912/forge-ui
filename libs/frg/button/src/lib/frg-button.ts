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
				flat: 'forge-button-variant-flat',
				outline: 'forge-button-variant-outline',
				ghost: 'forge-button-variant-ghost',
				link: 'forge-button-variant-link',
			},
			color: {
				primary: 'forge-button-color-primary',
				success: 'forge-button-color-success',
				danger: 'forge-button-color-danger',
				info: 'forge-button-color-info',
				warning: 'forge-button-color-warning',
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
			variant: 'flat',
			color: 'primary',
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

	public readonly color = input<ButtonVariants['color']>(this._config.color);

	public readonly size = input<ButtonVariants['size']>(this._config.size);

	constructor() {
		classes(() => [
			buttonVariants({ variant: this.variant(), color: this.color(), size: this.size() }),
			this._additionalClasses(),
		]);
	}

	setClass(classes: string): void {
		this._additionalClasses.set(classes);
	}
}
