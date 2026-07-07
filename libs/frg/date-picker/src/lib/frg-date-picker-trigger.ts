import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { OreFieldControl, OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { ButtonVariants, FrgButtonImports } from '@forge-ui/frg/button';
import { FrgPopoverTrigger } from '@forge-ui/frg/popover';
import { frg } from '@forge-ui/frg/utils';
import { ClassValue } from 'clsx';
import { FrgDatePickerTriggerBase, provideFrgDatePickerTrigger } from './frg-date-picker-trigger.token';
import { injectFrgDatePicker } from './frg-date-picker.token';

@Component({
	selector: 'frg-date-picker-trigger',
	imports: [FrgButtonImports, FrgPopoverTrigger, NgIcon, OreFieldControlDescribedBy],
	providers: [provideIcons({ lucideChevronDown }), provideFrgDatePickerTrigger(FrgDatePickerTrigger)],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'date-picker-trigger' },
	template: `
		<button
			[id]="buttonId()"
			type="button"
			[class]="_computedClass()"
			[disabled]="_disabled()"
			[attr.aria-invalid]="_ariaInvalid()"
			[attr.data-invalid]="_ariaInvalid()"
			[attr.data-touched]="_touched?.() ? 'true' : null"
			[attr.data-dirty]="_dirty?.() ? 'true' : null"
			[attr.data-matches-forge-invalid]="_forgeInvalid() ? 'true' : null"
			frgBtn
			[variant]="variant()"
			frgPopoverTrigger
			[frgPopoverTriggerFor]="_popover()"
			oreFieldControlDescribedBy
			[attr.data-placeholder]="_isPlaceholder() ? '' : null"
		>
			<span class="truncate">
				@if (_formattedDate(); as formattedDate) {
					{{ formattedDate }}
				} @else {
					<ng-content />
				}
			</span>

			@if (showTrigger()) {
				<ng-icon name="lucideChevronDown" />
			}
		</button>
	`,
})
export class FrgDatePickerTrigger implements FrgDatePickerTriggerBase {
	private static _nextId = 0;

	private readonly _fieldControl = inject(OreFieldControl, { optional: true });
	private readonly _datePicker = injectFrgDatePicker();

	private readonly _invalid = this._fieldControl?.invalid;
	protected readonly _forgeInvalid = computed(() => this.forceInvalid() || this._fieldControl?.forgeInvalid());
	protected readonly _dirty = this._fieldControl?.dirty;
	protected readonly _touched = this._fieldControl?.touched;

	protected readonly _ariaInvalid = computed(() => (this._invalid?.() ? 'true' : null));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly _computedClass = computed(() =>
		frg('forge-date-picker-trigger justify-between', this.userClass()),
	);

	protected readonly _isPlaceholder = computed(() => !this._datePicker.hasDate());

	/** The id of the button that opens the date picker. */
	public readonly buttonId = input<string>(`frg-date-picker-${++FrgDatePickerTrigger._nextId}`);

	/** @internal The id of the button that opens the date picker, used for labeling. */
	public readonly triggerId = this.buttonId;

	/** Forces the invalid state visually, regardless of form control state. */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly variant = input<ButtonVariants['variant']>('outline');

	public readonly showTrigger = input<boolean, BooleanInput>(true, { transform: booleanAttribute });

	protected readonly _popover = this._datePicker.popover;
	protected readonly _disabled = this._datePicker.disabledState;
	protected readonly _formattedDate = this._datePicker.formattedDate;
}
