import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	ElementRef,
	inject,
	input,
	model,
	numberAttribute,
	output,
	viewChild,
} from '@angular/core';
import { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import { type ClassValue } from 'clsx';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnInputOtp } from '../../../brain/input-otp/brn-input-otp';
import { hlm } from '../../../helpers/hlm';

/**
 * A one-time-code field: a row of boxes over a single real input.
 *
 * The input is visually hidden but genuinely present and focusable — stretched across the row
 * with transparent text and caret, rather than `display: none`, which would take it out of the
 * tab order and stop autofill finding it. Clicking anywhere on the row focuses it, and the
 * boxes are drawn from its value.
 *
 * The component owns the inputs and passes them down rather than hosting the directive: the
 * directive belongs on the `<input>`, which is a child, so it is read back with a viewChild.
 */
@Component({
	selector: 'hlm-input-otp',
	exportAs: 'hlmInputOtp',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [BrnInputOtp],
	host: {
		'[class]': 'computedClass()',
		'(click)': 'focusInput()',
	},
	template: `
		<input
			#field
			brnInputOtp
			[length]="length()"
			[numeric]="numeric()"
			[disabled]="disabled()"
			[value]="value()"
			(valueChange)="value.set($event)"
			(completed)="completed.emit($event)"
			(changed)="changed.emit($event)"
			[attr.aria-label]="ariaLabel()"
			[attr.aria-describedby]="describedBy()"
			[attr.aria-invalid]="invalid() || null"
			class="absolute inset-0 z-10 h-full w-full cursor-default bg-transparent text-transparent caret-transparent outline-none disabled:cursor-not-allowed"
		/>

		<!-- The boxes are a picture of the value; the input above them is the control. -->
		<div class="pointer-events-none flex items-center gap-2" aria-hidden="true">
			@for (slot of slots(); track $index) {
				<div [class]="slotClass(slot.active)">
					{{ slot.char }}
					@if (slot.active && !slot.char) {
						<span class="h-5 w-px animate-pulse bg-pulsar-text-color-default"></span>
					}
				</div>
			}
		</div>
	`,
})
export class HlmInputOtp {
	private readonly _formField = inject(BRN_FORM_FIELD_STATE, { optional: true });
	private readonly _inputEl = viewChild<ElementRef<HTMLInputElement>>('field');
	private readonly _otp = viewChild(BrnInputOtp);

	public readonly value = model('');
	public readonly length = input<number, NumberInput>(6, { transform: numberAttribute });
	public readonly numeric = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	public readonly ariaLabel = input('One-time code');
	public readonly error = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly completed = output<string>();
	public readonly changed = output<string>();

	protected readonly invalid = computed(() => this.error() || (this._formField?.invalid() ?? false));
	protected readonly describedBy = computed(() => this._formField?.describedBy() ?? null);

	/** Falls back to empty boxes for the first render, before the viewChild resolves. */
	protected readonly slots = computed(
		() =>
			this._otp()?.slots() ??
			Array.from({ length: this.length() }, () => ({ char: '', active: false, filled: false })),
	);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('relative inline-flex w-fit', this.userClass()));

	protected focusInput(): void {
		if (this.disabled()) return;
		this._inputEl()?.nativeElement.focus();
	}

	protected slotClass(active: boolean): string {
		return hlm(
			'flex h-11 w-10 items-center justify-center rounded-pulsar-default border text-lg font-medium',
			'border-pulsar-border-color-default bg-pulsar-background-color-default text-pulsar-text-color-default',
			// The active box wears the focus treatment: the real input is invisible and stretched
			// across the whole row, so its own outline would enclose everything.
			active ? 'border-pulsar-primary outline-2 outline-offset-2 outline-solid outline-pulsar-primary' : '',
			this.invalid() ? 'border-pulsar-error-text' : '',
			this.disabled() ? 'bg-pulsar-background-color-disabled text-pulsar-text-color-disabled' : '',
		);
	}
}
