import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnRadioGroup } from '../../../brain/radio-group/brn-radio-group';
import { hlm } from '../../../helpers/hlm';

export const radioGroupVariants = cva('flex', {
	variants: {
		orientation: {
			vertical: 'flex-col gap-2.5',
			horizontal: 'flex-row flex-wrap items-center gap-5',
		},
	},
	defaultVariants: {
		orientation: 'vertical',
	},
});

export type RadioGroupVariants = VariantProps<typeof radioGroupVariants>;

/**
 * Styled radio group. Bind it with `[(value)]`, or with `formControlName` / `ngModel` — the
 * headless layer is a ControlValueAccessor.
 *
 * Give the group an accessible name with `aria-labelledby` pointing at its heading, since the
 * options only name themselves.
 */
@Component({
	selector: 'hlm-radio-group',
	exportAs: 'hlmRadioGroup',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: BrnRadioGroup,
			inputs: ['value', 'disabled', 'required'],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
	template: '<ng-content />',
})
export class HlmRadioGroup {
	public readonly orientation = input<RadioGroupVariants['orientation']>('vertical');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(radioGroupVariants({ orientation: this.orientation() }), this.userClass()),
	);
}
