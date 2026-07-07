import type { BooleanInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	contentChild,
	forwardRef,
	input,
	linkedSignal,
	output,
	signal,
	untracked,
	viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OreFieldControl, provideOreLabelable } from '@forge-ui/ore/field';
import type { ChangeFn, TouchFn } from '@forge-ui/ore/forms';
import type { OreOverlayState } from '@forge-ui/ore/overlay';
import { OrePopover } from '@forge-ui/ore/popover';
import { FrgCalendarRange } from '@forge-ui/frg/calendar';
import { FrgPopoverImports } from '@forge-ui/frg/popover';
import { FrgDatePickerTriggerToken } from './frg-date-picker-trigger.token';
import { FrgDatePickerBase, provideFrgDatePicker } from './frg-date-picker.token';
import { injectFrgDateRangePickerConfig } from './frg-date-range-picker.token';

export const HLM_DATE_RANGE_PICKER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => FrgDateRangePicker),
	multi: true,
};

@Component({
	selector: 'frg-date-range-picker',
	imports: [FrgPopoverImports, FrgCalendarRange],
	providers: [
		HLM_DATE_RANGE_PICKER_VALUE_ACCESSOR,
		provideFrgDatePicker(FrgDateRangePicker),
		provideOreLabelable(FrgDateRangePicker),
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreFieldControl],
	host: { class: 'block' },
	template: `
		<frg-popover sideOffset="5" [state]="_popoverState()" (stateChanged)="_onStateChange($event)">
			<ng-content />

			<frg-popover-content class="w-fit p-0" *frgPopoverPortal="let ctx">
				<ng-content select="[frgDatePickerHeader]" />
				<frg-calendar-range
					class="rounded-none border-0"
					[startDate]="_start()"
					[captionLayout]="captionLayout()"
					[endDate]="_end()"
					[min]="min()"
					[max]="max()"
					[disabled]="_disabled()"
					(startDateChange)="_handleStartDayChange($event)"
					(endDateChange)="_handleEndDateChange($event)"
				/>
				<ng-content select="[frgDatePickerFooter]" />
			</frg-popover-content>
		</frg-popover>
	`,
})
export class FrgDateRangePicker<T> implements FrgDatePickerBase<T>, ControlValueAccessor {
	private readonly _config = injectFrgDateRangePickerConfig<T>();

	public readonly popover = viewChild.required(OrePopover);

	private readonly _trigger = contentChild(FrgDatePickerTriggerToken);

	/** Show dropdowns to navigate between months or years. */
	public readonly captionLayout = input<'dropdown' | 'label' | 'dropdown-months' | 'dropdown-years'>('label');

	/** The minimum date that can be selected.*/
	public readonly min = input<T>();

	/** The maximum date that can be selected. */
	public readonly max = input<T>();

	/** Determine if the date picker is disabled. */
	public readonly disabled = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	/** The selected value. */
	public readonly date = input<[T, T]>();

	protected readonly _mutableDate = linkedSignal(this.date);

	protected readonly _start = linkedSignal(() => this._mutableDate()?.[0]);
	protected readonly _end = linkedSignal(() => this._mutableDate()?.[1]);

	/** If true, the date picker will close when the end date is selected */
	public readonly autoCloseOnEndSelection = input<boolean, BooleanInput>(this._config.autoCloseOnEndSelection, {
		transform: booleanAttribute,
	});

	/** Defines how the date should be displayed in the UI.  */
	public readonly formatDates = input<(dates: [T | undefined, T | undefined]) => string>(this._config.formatDates);

	/** Defines how the date should be transformed before saving to model/form. */
	public readonly transformDates = input<(date: [T, T]) => [T, T]>(this._config.transformDates);

	protected readonly _popoverState = signal<OreOverlayState | null>(null);

	protected readonly _disabled = linkedSignal(this.disabled);

	/** @internal The disabled state as a readonly signal */
	public readonly disabledState = this._disabled.asReadonly();

	public readonly formattedDate = computed(() => {
		const start = this._start();
		const end = this._end();
		return start || end ? this.formatDates()([start, end]) : undefined;
	});

	public readonly dateChange = output<[T, T] | null>();

	public readonly labelableId = computed(() => this._trigger()?.triggerId());

	public readonly hasDate = computed(() => !!this._start() || !!this._end());

	protected _onChange?: ChangeFn<[T, T] | null>;
	protected _onTouched?: TouchFn;

	protected _onStateChange(state: OreOverlayState) {
		this._popoverState.set(state);
		if (state === 'closed') {
			this._onClose();
			this._onTouched?.();
		}
	}

	protected _handleStartDayChange(value: T | undefined) {
		this._start.set(value);
	}

	protected _handleEndDateChange(value: T | undefined): void {
		this._end.set(value);
		if (this._disabled()) return;

		const start = this._start();
		if (start && value) {
			const transformedDates = this.transformDates()([start, value]);
			this._mutableDate.set(transformedDates);
			this.dateChange.emit(transformedDates);
			this._onChange?.(transformedDates);

			if (this.autoCloseOnEndSelection()) {
				this._popoverState.set('closed');
			}
		}
	}

	/** CONTROL VALUE ACCESSOR */
	public writeValue(value: [T, T] | null): void {
		untracked(() => {
			if (!value) {
				this._mutableDate.set(undefined);
			} else {
				this._mutableDate.set(this.transformDates()(value));
			}
		});
	}

	public registerOnChange(fn: ChangeFn<[T, T] | null>): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: TouchFn): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabled.set(isDisabled);
	}

	public open() {
		this._popoverState.set('open');
	}

	public close() {
		this._popoverState.set('closed');
	}

	public reset() {
		this._mutableDate.set(undefined);
		this._start.set(undefined);
		this._end.set(undefined);
		this._onChange?.(null);
		this.dateChange.emit(null);
	}

	protected _onClose(): void {
		const dates = this._mutableDate();
		if (this._start() && !this._end() && dates) {
			this._start.set(dates[0]);
			this._end.set(dates[1]);
		}
	}
}
