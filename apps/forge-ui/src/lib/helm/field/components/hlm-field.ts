import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const fieldVariants = cva('flex', {
	variants: {
		orientation: {
			vertical: 'flex-col gap-1.5',
			horizontal: 'flex-row items-center justify-between gap-4',
			// the control leads, the text follows — checkboxes and switches
			inline: 'flex-row items-start gap-2.5',
		},
	},
	defaultVariants: {
		orientation: 'vertical',
	},
});

export type FieldVariants = VariantProps<typeof fieldVariants>;

/**
 * The layout primitive under a form control: label, control, description and message stacked
 * with one consistent rhythm, so every field in a form lines up without per-field spacing.
 *
 * It is layout only — it does not read your form state. Bind the label with `for`, and reach
 * for Form Field when you want the validation wiring done for you.
 */
@Component({
	selector: 'hlm-field',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'[class]': 'computedClass()',
		'[attr.data-orientation]': 'orientation()',
	},
	template: '<ng-content />',
})
export class HlmField {
	public readonly orientation = input<FieldVariants['orientation']>('vertical');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(fieldVariants({ orientation: this.orientation() }), this.userClass()),
	);
}
