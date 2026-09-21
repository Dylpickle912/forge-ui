import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { BrnButton } from '../../../brain';
import { injectBrnButtonConfig } from '../hlm-button.token';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const buttonVariants = cva(
	'flex gap-2 rounded-forge-default cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:outline-forge-error/20 aria-invalid:border aria-invalid:border-forge-error shrink-0 data-[disabled]:pointer-events-none disabled:pointer-events-none data-[disabled]:opacity-50 [&_hlm-icon]:pointer-events-none [&_hlm-icon]:shrink-0 leading-loose!',
	{
		variants: {
			appearance: {
				flat: '',
				outline: 'border',
				ghost: '',
				link: 'bg-transparent underline-offset-4 hover:underline active:no-underline focus-visible:active:no-underline'
			},
			color: {
				default: 'focus-visible:outline-forge-primary',
				primary: 'focus-visible:outline-forge-primary',
				error: 'focus-visible:outline-error',
				success: 'focus-visible:outline-success',
				warning: 'focus-visible:outline-warning',
				info: 'focus-visible:outline-warning',
			},
			size: {
				default: 'h-8 px-3 py-1.5 has-[>hlm-icon]:px-3',
				sm: 'h-6 gap-1.5 px-2 text-xs',
				lg: 'h-10 px-6 has-[>hlm-icon]:px-4',
				icon: 'size-8',
				'icon-sm': 'size-6',
				'icon-lg': 'size-10',
			}
		},
		compoundVariants: [
			// Default Flat
			{
				appearance: 'flat',
				color: 'default',
				class: 'bg-forge-background-inverse-primary/10 hover:bg-forge-background-inverse-primary/15 active:bg-forge-background-inverse-primary/15 hover:active:bg-forge-background-inverse-primary/10 dark:bg-forge-background-inverse-primary/15 dark:hover:bg-forge-background-inverse-primary/20 dark:active:bg-forge-background-inverse-primary/20 dark:hover:active:bg-forge-background-inverse-primary/15 text-forge-text-color-default focus-visible:outline-forge-primary'
			},
			// Default Outline
			{
				appearance: 'outline',
				color: 'default',
				class: 'bg-forge-core-inverse/5 border-forge-border-color-default text-forge-text-color-default hover:bg-forge-core-inverse/7.5 active:bg-forge-core-inverse/7.5 hover:active:bg-forge-core-inverse/5'
			},
			// Default Ghost
			{
				appearance: 'ghost',
				color: 'default',
				class: 'bg-transparent text-forge-text-color-default hover:bg-forge-core-inverse/5 active:bg-forge-core-inverse/5 hover:active:bg-transparent',
			},
			// Default Link
			{
				appearance: 'link',
				color: 'default',
				class: 'text-forge-text-color-default',
			},

			// Primary Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-forge-primary text-forge-primary-background-text hover:bg-forge-primary-background-hover active:bg-forge-primary-background-hover hover:active:bg-forge-primary',
			},
			// Primary Outline
			{
				appearance: 'outline',
				color: 'primary',
				class: 'bg-forge-primary-background-transparent border-forge-primary-text text-forge-primary-text hover:bg-forge-primary-background-transparent-hover active:bg-forge-primary-background-transparent-hover hover:active:bg-forge-primary-background-transparent'
			},
			// Primary Ghost
			{
				appearance: 'ghost',
				color: 'primary',
				class: 'bg-transparent text-forge-primary-text hover:bg-forge-primary-background-transparent active:bg-forge-primary-background-transparent hover:active:bg-transparent',
			},
			// Primary Link
			{
				appearance: 'link',
				color: 'primary',
				class: 'text-forge-primary-text',
			},

			// Success Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-forge-success text-forge-success-background-text hover:bg-forge-success-background-hover active:bg-forge-success-background-hover hover:active:bg-forge-success focus-visible:outline-forge-success',
			},
			// Success Outline
			{
				appearance: 'outline',
				color: 'success',
				class: 'bg-forge-success-background-transparent border-forge-success-text text-forge-success-text hover:bg-forge-success-background-transparent-hover active:bg-forge-success-background-transparent-hover hover:active:bg-forge-success-background-transparent'
			},
			// Success Ghost
			{
				appearance: 'ghost',
				color: 'success',
				class: 'bg-transparent text-forge-success-text hover:bg-forge-success-background-transparent active:bg-forge-success-background-transparent hover:active:bg-transparent',
			},
			// Success Link
			{
				appearance: 'link',
				color: 'success',
				class: 'text-forge-success-text',
			},

			// Error Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-forge-error text-forge-error-background-text hover:bg-forge-error-background-hover active:bg-forge-error-background-hover hover:active:bg-forge-error focus-visible:outline-forge-error',
			},
			// Error Outline
			{
				appearance: 'outline',
				color: 'error',
				class: 'bg-forge-error-background-transparent border-forge-error-text text-forge-error-text hover:bg-forge-error-background-transparent-hover active:bg-forge-error-background-transparent-hover hover:active:bg-forge-error-background-transparent'
			},
			// Error Ghost
			{
				appearance: 'ghost',
				color: 'error',
				class: 'bg-transparent text-forge-error-text hover:bg-forge-error-background-transparent active:bg-forge-error-background-transparent hover:active:bg-transparent',
			},
			// Error Link
			{
				appearance: 'link',
				color: 'error',
				class: 'text-forge-error-text',
			},

			// Warning Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-forge-warning text-forge-warning-background-text hover:bg-forge-warning-background-hover active:bg-forge-warning-background-hover hover:active:bg-forge-warning focus-visible:outline-forge-warning',
			},
			// Warning Outline
			{
				appearance: 'outline',
				color: 'warning',
				class: 'bg-forge-warning-background-transparent border-forge-warning-text text-forge-warning-text hover:bg-forge-warning-background-transparent-hover active:bg-forge-warning-background-transparent-hover hover:active:bg-forge-warning-background-transparent'
			},
			// Warning Ghost
			{
				appearance: 'ghost',
				color: 'warning',
				class: 'bg-transparent text-forge-warning-text hover:bg-forge-warning-background-transparent active:bg-forge-warning-background-transparent hover:active:bg-transparent',
			},
			// Warning Link
			{
				appearance: 'link',
				color: 'warning',
				class: 'text-forge-warning-text',
			},

			// Info Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-forge-info text-forge-info-background-text hover:bg-forge-info-background-hover active:bg-forge-info-background-hover hover:active:bg-forge-info focus-visible:outline-forge-info',
			},
			// Info Outline
			{
				appearance: 'outline',
				color: 'info',
				class: 'bg-forge-info-background-transparent border-forge-info-text text-forge-info-text hover:bg-forge-info-background-transparent-hover active:bg-forge-info-background-transparent-hover hover:active:bg-forge-info-background-transparent'
			},
			// Info Ghost
			{
				appearance: 'ghost',
				color: 'info',
				class: 'bg-transparent text-forge-info-text hover:bg-forge-info-background-transparent active:bg-forge-info-background-transparent hover:active:bg-transparent',
			},
			// Info Link
			{
				appearance: 'link',
				color: 'info',
				class: 'text-forge-info-text',
			},
		],
		defaultVariants: {
			appearance: 'flat',
			color: 'default',
			size: 'default',
		}
	},
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

@Directive({
	selector: 'button[hlmButton], a[hlmButton]',
	exportAs: 'hlmButton',
	hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
	host: {
		'[class]': 'computedClass()',
	}
})
export class HlmButton {
	private readonly _config = injectBrnButtonConfig();

	public readonly appearance = input<ButtonVariants['appearance']>(this._config.appearance ?? 'flat');
	public readonly color = input<ButtonVariants['color']>(this._config.color ?? 'default');
	public readonly size = input<ButtonVariants['size']>(this._config.size ?? 'default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		buttonVariants({
			appearance: this.appearance(),
			color: this.color(),
			size: this.size(),
		}),
		this.userClass(),
	));
}
