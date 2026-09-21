import {
	booleanAttribute,
	computed,
	Directive,
	forwardRef,
	inject,
	input,
	model,
	numberAttribute,
	output,
	signal,
} from '@angular/core';
import { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
	BRN_CALENDAR_SYSTEM,
	type BrnCalendarSystem,
	type BrnHourCycle,
} from '../calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../calendar-system/brn-gregorian-calendar';
import {
	type BrnTimeGranularity,
	type BrnTimeOfDay,
	clampTime,
	formatTime,
} from '../time-field/brn-time-field';

/** One entry in the list the picker offers. */
export interface BrnTimeOption {
	readonly value: BrnTimeOfDay;
	readonly label: string;
	readonly disabled: boolean;
}

/**
 * Headless time picker: a typed time field and a list of the times worth offering.
 *
 * The list exists because most times people enter are on the hour or the half hour, and
 * picking one is faster than typing four digits. The field exists because the moment a time is
 * not on the list — 16:37 — a list-only control has nothing to offer. Neither is enough on its
 * own, which is why this is both.
 *
 * The value is seconds into the day, so a duration is a subtraction and a day that is not
 * twenty-four hours long needs no special handling.
 */
@Directive({
	selector: '[brnTimePicker]',
	exportAs: 'brnTimePicker',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnTimePicker),
			multi: true,
		},
	],
})
export class BrnTimePicker implements ControlValueAccessor {
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	public readonly value = model<BrnTimeOfDay | null>(null);

	public readonly min = input<BrnTimeOfDay | null>(null);
	public readonly max = input<BrnTimeOfDay | null>(null);
	public readonly locale = input<string | undefined>(undefined);
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);

	public readonly granularity = input<BrnTimeGranularity>('minute');
	public readonly hourCycle = input<BrnHourCycle | undefined>(undefined);

	/** How far apart the offered times are, in minutes. */
	public readonly step = input<number, NumberInput>(30, { transform: numberAttribute });

	/** Called per offered time; return true to grey one out without removing it. */
	public readonly timeDisabled = input<((time: BrnTimeOfDay) => boolean) | null>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<BrnTimeOfDay | null>();

	public readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	public readonly effectiveHourCycle = computed<BrnHourCycle>(
		() => this.hourCycle() ?? (this.system().hoursInDay === 24 ? 12 : 24),
	);

	public readonly secondsInDay = computed(() => {
		const system = this.system();
		return system.hoursInDay * system.minutesInHour * system.secondsInMinute;
	});

	/**
	 * The times on offer, every `step` minutes from the start of the day.
	 *
	 * Bounded times are left out rather than shown disabled: a list that scrolls past two
	 * hundred unusable entries to reach the six that are usable is worse than a short one.
	 * `timeDisabled` is for the other kind — a slot that exists but is taken.
	 */
	public readonly options = computed<BrnTimeOption[]>(() => {
		const system = this.system();
		const stride = Math.max(this.step(), 1) * system.secondsInMinute;
		const granularity = this.granularity();
		const hourCycle = this.effectiveHourCycle();
		const disabled = this.timeDisabled();

		const min = this.min() ?? 0;
		const max = this.max() ?? this.secondsInDay() - 1;

		const options: BrnTimeOption[] = [];
		// Walk from the start of the day rather than from min, so the offered times land on
		// the half hours people expect even when the range starts at 09:20.
		for (let time = 0; time < this.secondsInDay(); time += stride) {
			if (time < min || time > max) continue;

			options.push({
				value: time,
				label: formatTime(system, time, granularity, hourCycle),
				disabled: disabled?.(time) ?? false,
			});
		}

		return options;
	});

	public readonly label = computed(() => {
		const value = this.value();
		if (value === null) return null;

		return formatTime(this.system(), value, this.granularity(), this.effectiveHourCycle());
	});

	public isSelected(time: BrnTimeOfDay): boolean {
		return this.value() === time;
	}

	public select(time: BrnTimeOfDay | null): void {
		if (this.disabled()) return;
		if (time !== null && this.timeDisabled()?.(time)) return;

		this.setValue(time === null ? null : clampTime(time, this.min(), this.max()));
	}

	public setValue(value: BrnTimeOfDay | null): void {
		if (this.disabled()) return;

		this.value.set(value);
		this._onChange(value);
		this._onTouched();
		this.changed.emit(value);
	}

	private _onChange: (value: BrnTimeOfDay | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: BrnTimeOfDay | null): void {
		this.value.set(value);
	}

	public registerOnChange(fn: (value: BrnTimeOfDay | null) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}
