import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnCheckbox } from '../../../brain/checkbox/brn-checkbox';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const checkboxVariants = cva(
	[
		'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-forge-default border p-0',
		'border-forge-border-color-strong bg-forge-background-color-default text-forge-primary-background-text',
		'data-[state=checked]:border-forge-primary data-[state=checked]:bg-forge-primary',
		'data-[state=indeterminate]:border-forge-primary data-[state=indeterminate]:bg-forge-primary',
		'data-[disabled]:cursor-not-allowed data-[disabled]:border-forge-border-color-subtle data-[disabled]:bg-forge-background-color-disabled data-[disabled]:text-forge-text-color-disabled',
		'data-[disabled]:data-[state=checked]:bg-forge-background-color-disabled',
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
				true: 'border-forge-error-text focus-visible:outline-forge-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			error: false,
		},
	},
);

export type CheckboxVariants = VariantProps<typeof checkboxVariants>;

/**
 * Styled checkbox. Bind it with `[(checked)]`, or with `formControlName` / `ngModel` — the
 * headless layer is a ControlValueAccessor.
 *
 * The tick and the dash are inline SVG rather than an icon-font glyph so the mark scales with
 * the box and needs no font to have loaded.
 */
@Component({
	selector: 'hlm-checkbox',
	exportAs: 'hlmCheckbox',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: BrnCheckbox,
			inputs: ['checked', 'disabled', 'required'],
			outputs: ['checkedChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
	template: `
		@switch (state()) {
			@case ('checked') {
				<svg
					class="size-full p-0.5"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M3 8.5 6.5 12 13 4.5" />
				</svg>
			}
			@case ('indeterminate') {
				<svg
					class="size-full p-0.5"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<path d="M3.5 8h9" />
				</svg>
			}
		}
	`,
})
export class HlmCheckbox {
	private readonly _checkbox = inject(BrnCheckbox, { self: true });
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	public readonly size = input<CheckboxVariants['size']>('default');
	public readonly error = input<CheckboxVariants['error']>(false);

	protected readonly state = this._checkbox.state;
	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(checkboxVariants({ size: this.size(), error: this.invalid() }), this.userClass()),
	);
}
