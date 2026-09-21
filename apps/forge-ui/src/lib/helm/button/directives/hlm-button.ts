import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { BrnButton } from '../../../brain';
import { injectBrnButtonConfig } from '../hlm-button.token';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const buttonVariants = cva(
	'flex gap-2 rounded-pulsar-default cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:outline-pulsar-error/20 aria-invalid:border aria-invalid:border-pulsar-error shrink-0 data-[disabled]:pointer-events-none disabled:pointer-events-none data-[disabled]:opacity-50 [&_hlm-icon]:pointer-events-none [&_hlm-icon]:shrink-0 leading-loose!',
	{
		variants: {
			appearance: {
				flat: '',
				outline: 'border',
				ghost: '',
				link: 'bg-transparent underline-offset-4 hover:underline active:no-underline focus-visible:active:no-underline'
			},
			color: {
				default: 'focus-visible:outline-pulsar-primary',
				primary: 'focus-visible:outline-pulsar-primary',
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
				class: 'bg-pulsar-background-inverse-primary/10 hover:bg-pulsar-background-inverse-primary/15 active:bg-pulsar-background-inverse-primary/15 hover:active:bg-pulsar-background-inverse-primary/10 dark:bg-pulsar-background-inverse-primary/15 dark:hover:bg-pulsar-background-inverse-primary/20 dark:active:bg-pulsar-background-inverse-primary/20 dark:hover:active:bg-pulsar-background-inverse-primary/15 text-pulsar-text-color-default focus-visible:outline-pulsar-primary'
			},
			// Default Outline
			{
				appearance: 'outline',
				color: 'default',
				class: 'bg-pulsar-core-inverse/5 border-pulsar-border-color-default text-pulsar-text-color-default hover:bg-pulsar-core-inverse/7.5 active:bg-pulsar-core-inverse/7.5 hover:active:bg-pulsar-core-inverse/5'
			},
			// Default Ghost
			{
				appearance: 'ghost',
				color: 'default',
				class: 'bg-transparent text-pulsar-text-color-default hover:bg-pulsar-core-inverse/5 active:bg-pulsar-core-inverse/5 hover:active:bg-transparent',
			},
			// Default Link
			{
				appearance: 'link',
				color: 'default',
				class: 'text-pulsar-text-color-default',
			},

			// Primary Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-pulsar-primary text-pulsar-primary-background-text hover:bg-pulsar-primary-background-hover active:bg-pulsar-primary-background-hover hover:active:bg-pulsar-primary',
			},
			// Primary Outline
			{
				appearance: 'outline',
				color: 'primary',
				class: 'bg-pulsar-primary-background-transparent border-pulsar-primary-text text-pulsar-primary-text hover:bg-pulsar-primary-background-transparent-hover active:bg-pulsar-primary-background-transparent-hover hover:active:bg-pulsar-primary-background-transparent'
			},
			// Primary Ghost
			{
				appearance: 'ghost',
				color: 'primary',
				class: 'bg-transparent text-pulsar-primary-text hover:bg-pulsar-primary-background-transparent active:bg-pulsar-primary-background-transparent hover:active:bg-transparent',
			},
			// Primary Link
			{
				appearance: 'link',
				color: 'primary',
				class: 'text-pulsar-primary-text',
			},

			// Success Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-pulsar-success text-pulsar-success-background-text hover:bg-pulsar-success-background-hover active:bg-pulsar-success-background-hover hover:active:bg-pulsar-success focus-visible:outline-pulsar-success',
			},
			// Success Outline
			{
				appearance: 'outline',
				color: 'success',
				class: 'bg-pulsar-success-background-transparent border-pulsar-success-text text-pulsar-success-text hover:bg-pulsar-success-background-transparent-hover active:bg-pulsar-success-background-transparent-hover hover:active:bg-pulsar-success-background-transparent'
			},
			// Success Ghost
			{
				appearance: 'ghost',
				color: 'success',
				class: 'bg-transparent text-pulsar-success-text hover:bg-pulsar-success-background-transparent active:bg-pulsar-success-background-transparent hover:active:bg-transparent',
			},
			// Success Link
			{
				appearance: 'link',
				color: 'success',
				class: 'text-pulsar-success-text',
			},

			// Error Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-pulsar-error text-pulsar-error-background-text hover:bg-pulsar-error-background-hover active:bg-pulsar-error-background-hover hover:active:bg-pulsar-error focus-visible:outline-pulsar-error',
			},
			// Error Outline
			{
				appearance: 'outline',
				color: 'error',
				class: 'bg-pulsar-error-background-transparent border-pulsar-error-text text-pulsar-error-text hover:bg-pulsar-error-background-transparent-hover active:bg-pulsar-error-background-transparent-hover hover:active:bg-pulsar-error-background-transparent'
			},
			// Error Ghost
			{
				appearance: 'ghost',
				color: 'error',
				class: 'bg-transparent text-pulsar-error-text hover:bg-pulsar-error-background-transparent active:bg-pulsar-error-background-transparent hover:active:bg-transparent',
			},
			// Error Link
			{
				appearance: 'link',
				color: 'error',
				class: 'text-pulsar-error-text',
			},

			// Warning Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-pulsar-warning text-pulsar-warning-background-text hover:bg-pulsar-warning-background-hover active:bg-pulsar-warning-background-hover hover:active:bg-pulsar-warning focus-visible:outline-pulsar-warning',
			},
			// Warning Outline
			{
				appearance: 'outline',
				color: 'warning',
				class: 'bg-pulsar-warning-background-transparent border-pulsar-warning-text text-pulsar-warning-text hover:bg-pulsar-warning-background-transparent-hover active:bg-pulsar-warning-background-transparent-hover hover:active:bg-pulsar-warning-background-transparent'
			},
			// Warning Ghost
			{
				appearance: 'ghost',
				color: 'warning',
				class: 'bg-transparent text-pulsar-warning-text hover:bg-pulsar-warning-background-transparent active:bg-pulsar-warning-background-transparent hover:active:bg-transparent',
			},
			// Warning Link
			{
				appearance: 'link',
				color: 'warning',
				class: 'text-pulsar-warning-text',
			},

			// Info Flat
			{
				appearance: 'flat',
				color: 'primary',
				class: 'bg-pulsar-info text-pulsar-info-background-text hover:bg-pulsar-info-background-hover active:bg-pulsar-info-background-hover hover:active:bg-pulsar-info focus-visible:outline-pulsar-info',
			},
			// Info Outline
			{
				appearance: 'outline',
				color: 'info',
				class: 'bg-pulsar-info-background-transparent border-pulsar-info-text text-pulsar-info-text hover:bg-pulsar-info-background-transparent-hover active:bg-pulsar-info-background-transparent-hover hover:active:bg-pulsar-info-background-transparent'
			},
			// Info Ghost
			{
				appearance: 'ghost',
				color: 'info',
				class: 'bg-transparent text-pulsar-info-text hover:bg-pulsar-info-background-transparent active:bg-pulsar-info-background-transparent hover:active:bg-transparent',
			},
			// Info Link
			{
				appearance: 'link',
				color: 'info',
				class: 'text-pulsar-info-text',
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
