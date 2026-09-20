import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const inputVariants = cva(
	[
		'flex w-full min-w-0 rounded-pulsar-default border border-pulsar-border-color-default bg-pulsar-background-color-default text-pulsar-text-color-default',
		'placeholder:text-pulsar-text-color-subtle',
		'hover:border-pulsar-border-color-strong',
		'disabled:cursor-not-allowed disabled:border-pulsar-border-color-subtle disabled:bg-pulsar-background-color-disabled disabled:text-pulsar-text-color-disabled disabled:hover:border-pulsar-border-color-subtle',
		'read-only:bg-pulsar-background-color-subtle',
		// the file button is a shadow part of the control, so it is styled here rather than by the consumer
		'file:mr-3 file:h-full file:cursor-pointer file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-pulsar-text-color-default',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			size: {
				default: 'h-8 px-2.5 text-sm',
				sm: 'h-6 px-2 text-xs',
				lg: 'h-10 px-3 text-base',
			},
			error: {
				true: 'border-pulsar-error-text hover:border-pulsar-error-text focus-visible:outline-pulsar-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			error: false,
		},
	},
);

export type InputVariants = VariantProps<typeof inputVariants>;

/**
 * Styled text input. A directive, not a component — apply it to a native `<input>` so forms,
 * validation and the browser's own autofill keep working untouched.
 *
 * `error` is derived from `aria-invalid` when you do not set it explicitly, so a control bound
 * to a failed Angular form picks up the error border on its own.
 */
@Directive({
	selector: 'input[hlmInput]',
	exportAs: 'hlmInput',
	host: {
		'[class]': 'computedClass()',
		'[attr.aria-invalid]': 'error() || null',
	},
})
export class HlmInput {
	public readonly size = input<InputVariants['size']>('default');
	public readonly error = input<InputVariants['error']>(false);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(inputVariants({ size: this.size(), error: this.error() }), this.userClass()),
	);
}
