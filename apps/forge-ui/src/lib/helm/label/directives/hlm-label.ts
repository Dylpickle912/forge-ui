import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnLabel } from '../../../brain/label/brn-label';
import { hlm } from '../../../helpers/hlm';

export const labelVariants = cva(
	'inline-flex items-center gap-1.5 font-medium leading-none select-none text-pulsar-text-color-default data-[disabled]:cursor-not-allowed data-[disabled]:text-pulsar-text-color-disabled [&>[data-required]]:text-pulsar-error-text',
	{
		variants: {
			color: {
				default: '',
				subtle: 'text-pulsar-text-color-subtle',
				error: 'text-pulsar-error-text',
			},
			size: {
				default: 'text-sm',
				sm: 'text-xs',
				lg: 'text-base',
			},
		},
		defaultVariants: {
			color: 'default',
			size: 'default',
		},
	},
);

export type LabelVariants = VariantProps<typeof labelVariants>;

/**
 * Styled label. Pair it with a control through the native `for` attribute — the browser then
 * forwards clicks and screen readers announce the control by this text.
 */
@Directive({
	selector: 'label[hlmLabel]',
	exportAs: 'hlmLabel',
	hostDirectives: [{ directive: BrnLabel, inputs: ['disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmLabel {
	public readonly color = input<LabelVariants['color']>('default');
	public readonly size = input<LabelVariants['size']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(labelVariants({ color: this.color(), size: this.size() }), this.userClass()),
	);
}
