import {
	booleanAttribute,
	computed,
	Directive,
	effect,
	ElementRef,
	forwardRef,
	inject,
	input,
	model,
	output,
	signal,
	untracked,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
	BRN_CALENDAR_SYSTEM,
	type BrnCalendarSystem,
	type BrnDateFieldPart,
	type BrnDateSegmentType,
	type BrnHourCycle,
} from '../calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../calendar-system/brn-gregorian-calendar';
import {
	applyDigit,
	type BrnDateSegmentValues,
	EMPTY_SEGMENTS,
	formatSegment,
	isSeparatorKey,
	segmentDigits,
	segmentLabel,
	segmentPlaceholder,
	segmentRange,
	to24Hour,
} from '../date-field/brn-date-field-parts';
import { BRN_SEGMENTED_FIELD, type BrnSegmentedField } from '../date-field/brn-segmented-field';
import {
	type BrnTimeGranularity,
	type BrnTimeOfDay,
	clampTime,
	localeHourCycle,
	secondsToSegments,
} from './brn-time-field-parts';

export type { BrnTimeGranularity, BrnTimeOfDay };
export { clampTime, formatTime, secondsToSegments } from './brn-time-field-parts';

/**
 * Headless segmented time field: a time typed in place, one segment at a time.
 *
 * The same control as the date field over different segments, and deliberately the same
 * implementation of the parts that are the same — the segments, the typing, the spinning and
 * the roving tab stop all come from the shared segment directive. Two copies of those rules
 * drift apart the first time one of them is fixed.
 *
 * The value is a count of seconds into the day rather than an hour-minute-second triple,
 * because that is a number: a duration between two times is a subtraction, sorting is
 * sorting, and a day that is not twenty-four hours long needs no special handling.
 */
@Directive({
	selector: '[brnTimeField]',
	exportAs: 'brnTimeField',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnTimeField),
			multi: true,
		},
		{
			provide: BRN_SEGMENTED_FIELD,
			useExisting: forwardRef(() => BrnTimeField),
		},
	],
	host: {
		role: 'group',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.aria-invalid]': 'outOfRange() || null',
		'[attr.data-disabled]': 'disabled() || null',
		'(focusout)': 'onFocusOut($event)',
	},
})
export class BrnTimeField implements ControlValueAccessor, BrnSegmentedField {
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	public readonly value = model<BrnTimeOfDay | null>(null);

	public readonly min = input<BrnTimeOfDay | null>(null);
	public readonly max = input<BrnTimeOfDay | null>(null);
	public readonly locale = input<string | undefined>(undefined);
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);

	/** To the minute, or to the second. */
	public readonly granularity = input<BrnTimeGranularity>('minute');
	public readonly hourCycleInput = input<BrnHourCycle | undefined>(undefined, { alias: 'hourCycle' });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	public readonly readonly = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<BrnTimeOfDay | null>();

	private readonly _values = signal<BrnDateSegmentValues>({ ...EMPTY_SEGMENTS });
	public readonly values = this._values.asReadonly();

	private readonly _focusedIndex = signal(0);
	public readonly focusedIndex = this._focusedIndex.asReadonly();

	private readonly _elements = new Map<BrnDateSegmentType, HTMLElement>();
	private _buffer = '';
	private _bufferFor: BrnDateSegmentType | null = null;

	public readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	public readonly hourCycle = computed<BrnHourCycle>(() => {
		const explicit = this.hourCycleInput();
		if (explicit) return explicit;

		// A twelve-hour clock only means anything on a day with two halves of twelve hours.
		return this.system().hoursInDay === 24 ? localeHourCycle(this.locale()) : 24;
	});

	/** Seconds in one whole day, which is three questions for the system and no assumptions. */
	public readonly secondsInDay = computed(() => {
		const system = this.system();
		return system.hoursInDay * system.minutesInHour * system.secondsInMinute;
	});

	/**
	 * The time half of what the system lays out for a full date.
	 *
	 * Taken from there rather than assembled here, so the separator between hours and minutes
	 * and the placing of AM and PM are whatever that calendar and locale use, without the
	 * system needing a second method that would only ever agree with the first.
	 */
	public readonly parts = computed<readonly BrnDateFieldPart[]>(() => {
		const all = this.system().fieldParts(this.granularity(), this.hourCycle());
		const first = all.findIndex((part) => part.kind === 'segment' && part.type === 'hour');

		return first < 0 ? [] : all.slice(first);
	});

	public readonly segments = computed<BrnDateSegmentType[]>(() =>
		this.parts().filter((part) => part.kind === 'segment').map((part) => part.type),
	);

	public readonly isEmpty = computed(() => this.segments().every((type) => this._values()[type] === null));

	public readonly outOfRange = computed(() => {
		const value = this.value();
		if (value === null) return false;

		return value !== clampTime(value, this.min(), this.max());
	});

	constructor() {
		// Take the segments from the value whenever it says something they do not already say.
		// The comparison matters: clearing a segment drops the value to null, and a blind
		// re-sync would then wipe every other segment the user had typed.
		effect(() => {
			const value = this.value();
			const granularity = this.granularity();
			const hourCycle = this.hourCycle();
			const system = this.system();

			untracked(() => {
				if (this._toSeconds(this._values()) === value) return;

				this._values.set(secondsToSegments(system, value, granularity, hourCycle));
			});
		});

		effect(() => {
			const count = this.segments().length;
			untracked(() => {
				if (this._focusedIndex() > count - 1) this._focusedIndex.set(Math.max(count - 1, 0));
			});
		});
	}

	// ---------------------------------------------------------------- reading

	public label(type: BrnDateSegmentType): string {
		return segmentLabel(type);
	}

	public text(type: BrnDateSegmentType): string {
		return formatSegment(type, this._values()) ?? segmentPlaceholder(type);
	}

	public isFilled(type: BrnDateSegmentType): boolean {
		return formatSegment(type, this._values()) !== null;
	}

	public indexOf(type: BrnDateSegmentType): number {
		return this.segments().indexOf(type);
	}

	public isFocused(type: BrnDateSegmentType): boolean {
		return this.segments()[this._focusedIndex()] === type;
	}

	public range(type: BrnDateSegmentType) {
		return segmentRange(this.system(), type, this._values(), this.hourCycle());
	}

	public ariaValueNow(type: BrnDateSegmentType): number | null {
		const values = this._values();
		if (type === 'dayPeriod') return values.dayPeriod === null ? null : values.dayPeriod === 'AM' ? 0 : 1;
		return values[type];
	}

	public ariaValueText(type: BrnDateSegmentType): string {
		return this.isFilled(type) ? this.text(type) : 'Empty';
	}

	// ---------------------------------------------------------------- moving

	public registerSegment(type: BrnDateSegmentType, element: HTMLElement): void {
		this._elements.set(type, element);
	}

	public unregisterSegment(type: BrnDateSegmentType): void {
		this._elements.delete(type);
	}

	public focusIndex(index: number): void {
		const segments = this.segments();
		if (segments.length === 0) return;

		const clamped = Math.min(Math.max(index, 0), segments.length - 1);
		this._focusedIndex.set(clamped);
		this._resetBuffer();

		const element = this._elements.get(segments[clamped]);
		if (element && element.ownerDocument.activeElement !== element) element.focus();
	}

	public focusSegment(type: BrnDateSegmentType): void {
		const index = this.indexOf(type);
		if (index >= 0 && index !== this._focusedIndex()) {
			this._focusedIndex.set(index);
			this._resetBuffer(type);
		}
	}

	public move(delta: number): void {
		const step = this._readingDirection() === 'rtl' ? -delta : delta;
		this.focusIndex(this._focusedIndex() + step);
	}

	public moveToEdge(edge: 'first' | 'last'): void {
		this.focusIndex(edge === 'first' ? 0 : this.segments().length - 1);
	}

	private _readingDirection(): 'ltr' | 'rtl' {
		const view = this._host.nativeElement.ownerDocument?.defaultView;
		if (!view) return 'ltr';

		return view.getComputedStyle(this._host.nativeElement).direction === 'rtl' ? 'rtl' : 'ltr';
	}

	// ---------------------------------------------------------------- editing

	public spin(type: BrnDateSegmentType, delta: 1 | -1): void {
		if (this.disabled() || this.readonly()) return;

		if (type === 'dayPeriod') {
			this._set('dayPeriod', this._values().dayPeriod === 'AM' ? 'PM' : 'AM');
			return;
		}

		const range = this.range(type);
		const current = this._values()[type];

		if (current === null) return this._set(type, range.min);

		const span = range.max - range.min + 1;
		this._set(type, ((current - range.min + delta + span) % span) + range.min);
	}

	public typeDigit(type: BrnDateSegmentType, digit: string): void {
		if (this.disabled() || this.readonly() || type === 'dayPeriod') return;

		if (this._bufferFor !== type) this._resetBuffer(type);

		const result = applyDigit(this._buffer, digit, this.range(type), segmentDigits(type));
		this._buffer = result.buffer;
		this._set(type, result.value);

		if (result.advance) {
			this._buffer = '';
			this.move(1);
		}
	}

	public setDayPeriod(period: 'AM' | 'PM'): void {
		if (this.disabled() || this.readonly()) return;
		this._set('dayPeriod', period);
	}

	public clear(type: BrnDateSegmentType): void {
		if (this.disabled() || this.readonly()) return;

		this._resetBuffer(type);
		this._set(type, null);
	}

	private _set(type: BrnDateSegmentType, value: number | 'AM' | 'PM' | null): void {
		const next: BrnDateSegmentValues = { ...this._values() };

		if (type === 'dayPeriod') next.dayPeriod = value as 'AM' | 'PM' | null;
		else next[type] = value as number | null;

		this._values.set(next);
		this._emit(this._toSeconds(next));
	}

	/** Seconds into the day, or null while the time is still incomplete. */
	private _toSeconds(values: BrnDateSegmentValues): BrnTimeOfDay | null {
		const system = this.system();

		for (const type of this.segments()) {
			if (values[type] === null) return null;
			if (type !== 'dayPeriod' && (values[type] as number) < this.range(type).min) return null;
		}

		const hour = to24Hour(values.hour as number, values.dayPeriod);
		const minute = values.minute as number;
		const second = this.granularity() === 'second' ? (values.second as number) : 0;

		return (hour * system.minutesInHour + minute) * system.secondsInMinute + second;
	}

	private _emit(value: BrnTimeOfDay | null): void {
		if (this.value() === value) return;

		this.value.set(value);
		this._onChange(value);
		this.changed.emit(value);
	}

	private _resetBuffer(type: BrnDateSegmentType | null = null): void {
		this._buffer = '';
		this._bufferFor = type;
	}

	/**
	 * Snap an out-of-range time into range once focus has left the field.
	 *
	 * Not while typing: the first digit of an hour is an hour in its own right, so a field
	 * bounded to the afternoon would yank every time you started typing one.
	 */
	protected onFocusOut(event: FocusEvent): void {
		const next = event.relatedTarget as Node | null;
		if (next && this._host.nativeElement.contains(next)) return;

		this.markTouched();

		const value = this.value();
		if (value === null) return;

		const clamped = clampTime(value, this.min(), this.max());
		if (clamped !== value) this._emit(clamped);
	}

	public markTouched(): void {
		this._onTouched();
	}

	// ---------------------------------------------------------------- forms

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
