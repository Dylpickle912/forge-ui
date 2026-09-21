import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnRadio } from '../../../brain/radio-group/brn-radio';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const radioVariants = cva(
	[
		'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border p-0',
		'border-pulsar-border-color-strong bg-pulsar-background-color-default text-pulsar-primary',
		'data-[state=checked]:border-pulsar-primary',
		'data-[disabled]:cursor-not-allowed data-[disabled]:border-pulsar-border-color-subtle data-[disabled]:bg-pulsar-background-color-disabled data-[disabled]:text-pulsar-text-color-disabled',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			size: {
				default: 'size-4',
				sm: 'size-3.5',
				lg: 'size-5',
			},
			error: {
				true: 'border-pulsar-error-text focus-visible:outline-pulsar-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			error: false,
		},
	},
);

export type RadioVariants = VariantProps<typeof radioVariants>;

/**
 * One styled option inside `<hlm-radio-group>`.
 *
 * The selected mark is a filled dot rather than a tick: round and filled is what tells a user
 * at a glance that this is a one-of-many choice and not a checkbox.
 */
@Component({
	selector: 'hlm-radio',
	exportAs: 'hlmRadio',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: BrnRadio, inputs: ['value', 'disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
	template: `
		@if (checked()) {
			<span class="block size-1/2 rounded-full bg-current"></span>
		}
	`,
})
export class HlmRadio {
	private readonly _radio = inject(BrnRadio, { self: true });
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<RadioVariants['size']>('default');
	public readonly error = input<RadioVariants['error']>(false);

	protected readonly checked = this._radio.checked;
	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(radioVariants({ size: this.size(), error: this.invalid() }), this.userClass()),
	);
}
