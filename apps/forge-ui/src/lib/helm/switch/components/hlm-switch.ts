import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnSwitch } from '../../../brain/switch/brn-switch';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const switchVariants = cva(
	[
		'inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent p-[2px]',
		'bg-pulsar-background-color-strong transition-colors',
		'data-[state=checked]:bg-pulsar-primary',
		'data-[disabled]:cursor-not-allowed data-[disabled]:bg-pulsar-background-color-disabled data-[disabled]:border-pulsar-border-color-subtle',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			size: {
				default: 'h-5 w-9',
				sm: 'h-4 w-7',
				lg: 'h-6 w-11',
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

/** The travelling knob. Sized off the track so the three sizes stay proportional. */
const thumbVariants = cva(
	'pointer-events-none block rounded-full bg-pulsar-core shadow-sm transition-transform duration-150',
	{
		variants: {
			size: {
				default: 'size-4 data-[state=checked]:translate-x-4',
				sm: 'size-3 data-[state=checked]:translate-x-3',
				lg: 'size-5 data-[state=checked]:translate-x-5',
			},
		},
		defaultVariants: {
			size: 'default',
		},
	},
);

export type SwitchVariants = VariantProps<typeof switchVariants>;

/**
 * Styled switch. Bind it with `[(checked)]`, or with `formControlName` / `ngModel` — the
 * headless layer is a ControlValueAccessor.
 *
 * Use a switch when the change applies the moment it is flipped, and a Checkbox when it is a
 * value the user still has to save.
 */
@Component({
	selector: 'hlm-switch',
	exportAs: 'hlmSwitch',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: BrnSwitch,
			inputs: ['checked', 'disabled', 'required'],
			outputs: ['checkedChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
	template: `<span [class]="thumbClass()" [attr.data-state]="checked() ? 'checked' : 'unchecked'"></span>`,
})
export class HlmSwitch {
	private readonly _switch = inject(BrnSwitch, { self: true });
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<SwitchVariants['size']>('default');
	public readonly error = input<SwitchVariants['error']>(false);

	protected readonly checked = this._switch.checked;
	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(switchVariants({ size: this.size(), error: this.invalid() }), this.userClass()),
	);
	protected readonly thumbClass = computed(() => thumbVariants({ size: this.size() }));
}
