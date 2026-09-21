import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const inputVariants = cva(
	[
		'flex w-full min-w-0 rounded-forge-default border border-forge-border-color-default bg-forge-background-color-default text-forge-text-color-default',
		'placeholder:text-forge-text-color-subtle',
		'hover:border-forge-border-color-strong',
		'disabled:cursor-not-allowed disabled:border-forge-border-color-subtle disabled:bg-forge-background-color-disabled disabled:text-forge-text-color-disabled disabled:hover:border-forge-border-color-subtle',
		'read-only:bg-forge-background-color-subtle',
		// the file button is a shadow part of the control, so it is styled here rather than by the consumer
		'file:mr-3 file:h-full file:cursor-pointer file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-forge-text-color-default',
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
				true: 'border-forge-error-text hover:border-forge-error-text focus-visible:outline-forge-error',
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
 * Inside an `<hlm-form-field>` it picks the failure state and the description id up from the
 * field, so the field never has to write attributes onto this element. `error` set explicitly
 * still wins, for the cases where the styling is driven by something other than a form.
 */
@Directive({
	selector: 'input[hlmInput]',
	exportAs: 'hlmInput',
	host: {
		'[class]': 'computedClass()',
		'[attr.aria-invalid]': 'invalid() || null',
		'[attr.aria-describedby]': 'describedBy()',
	},
})
export class HlmInput {
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<InputVariants['size']>('default');
	public readonly error = input<InputVariants['error']>(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));
	protected readonly describedBy = computed(() => this._field?.describedBy() ?? null);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(inputVariants({ size: this.size(), error: this.invalid() }), this.userClass()),
	);
}
