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
	OnDestroy,
	OnInit,
	output,
	signal,
	untracked,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
	applyDigit,
	type BrnDateFieldPart,
	type BrnDateGranularity,
	type BrnDateSegmentType,
	type BrnDateSegmentValues,
	type BrnDateValue,
	type BrnHourCycle,
	clampToBounds,
	daysInPeriod,
	EMPTY_SEGMENTS,
	formatSegment,
	isSeparatorKey,
	parsePasted,
	requiredSegments,
	sameValue,
	segmentDigits,
	segmentLabel,
	segmentPlaceholder,
	segmentRange,
	segmentsToValue,
	valueToSegments,
} from './brn-date-field-parts';
import { BRN_CALENDAR_SYSTEM, type BrnCalendarSystem } from '../calendar-system/brn-calendar-system';
import { BRN_SEGMENTED_FIELD, type BrnSegmentedField } from './brn-segmented-field';
import { BrnGregorianCalendar } from '../calendar-system/brn-gregorian-calendar';

/**
 * Headless segmented date field: a date typed in place, one segment at a time.
 *
 * The segments are held as independent numbers rather than as a `Date`, because a half-typed
 * date is not a date. Pushing every keystroke through `new Date()` is what makes a field jump
 * to some other year while the user is still typing this one — the value only appears once
 * every required segment is filled and the combination is real.
 *
 * The order of the segments and the separators between them come from the locale, so
 * `dd/mm/yyyy`, `mm/dd/yyyy` and `yyyy-mm-dd` are the same code path. A hardcoded order is
 * correct in exactly one country.
 */
@Directive({
	selector: '[brnDateField]',
	exportAs: 'brnDateField',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => BrnDateField),
			multi: true,
		},
		{
			provide: BRN_SEGMENTED_FIELD,
			useExisting: forwardRef(() => BrnDateField),
		},
	],
	host: {
		role: 'group',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.aria-invalid]': 'outOfRange() || null',
		'[attr.data-disabled]': 'disabled() || null',
		'(focusout)': 'onFocusOut($event)',
		'(paste)': 'onPaste($event)',
	},
})
export class BrnDateField implements ControlValueAccessor, BrnSegmentedField {
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	public readonly value = model<BrnDateValue | null>(null);

	public readonly min = input<BrnDateValue | null>(null);
	public readonly max = input<BrnDateValue | null>(null);
	public readonly locale = input<string | undefined>(undefined);

	/** The calendar this field types dates in. See BrnCalendar's calendarSystem. */
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);

	public readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	/** How far down the field goes: to the day, the minute or the second. */
	public readonly granularity = input<BrnDateGranularity>('day');
	/** 12 or 24. Undefined follows the locale, which is what people expect by default. */
	public readonly hourCycleInput = input<BrnHourCycle | undefined>(undefined, { alias: 'hourCycle' });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	public readonly readonly = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	private readonly _disabledByForm = signal(false);
	public readonly disabled = computed(() => this.disabledInput() || this._disabledByForm());

	public readonly changed = output<BrnDateValue | null>();

	private readonly _values = signal<BrnDateSegmentValues>({ ...EMPTY_SEGMENTS });
	public readonly values = this._values.asReadonly();

	/** Which segment the roving tab stop is on. */
	private readonly _focusedIndex = signal(0);
	public readonly focusedIndex = this._focusedIndex.asReadonly();

	/** Each segment's element, so the roving index can move the DOM focus with it. */
	private readonly _elements = new Map<BrnDateSegmentType, HTMLElement>();

	/** Digits typed into the current segment so far, so 0 then 9 reads as 09 and not as 9. */
	private _buffer = '';
	private _bufferFor: BrnDateSegmentType | null = null;

	public readonly hourCycle = computed<BrnHourCycle>(() => {
		const explicit = this.hourCycleInput();
		if (explicit) return explicit;

		// A twelve-hour clock only means anything on a day with two halves of twelve hours.
		return this.system().hoursInDay === 24 ? localeHourCycle(this.locale()) : 24;
	});

	public readonly parts = computed<readonly BrnDateFieldPart[]>(() =>
		this.system().fieldParts(this.granularity(), this.hourCycle()),
	);

	public readonly segments = computed<BrnDateSegmentType[]>(() =>
		this.parts().filter((part) => part.kind === 'segment').map((part) => part.type),
	);

	public readonly isEmpty = computed(() => this.segments().every((type) => this._values()[type] === null));

	/**
	 * A complete value outside min/max. Announced rather than corrected while the user is still
	 * in the field — see onFocusOut for why.
	 */
	public readonly outOfRange = computed(() => {
		const value = this.value();
		if (value === null) return false;

		return !sameValue(value, clampToBounds(value, this.min(), this.max()));
	});

	constructor() {
		// Take the segments from the value whenever it says something the segments do not
		// already say. The comparison matters: clearing a segment sets the value to null, and
		// a blind re-sync would then wipe every other segment the user had typed.
		effect(() => {
			const value = this.value();
			const granularity = this.granularity();
			const hourCycle = this.hourCycle();

			const system = this.system();

			untracked(() => {
				const current = segmentsToValue(system, this._values(), granularity, hourCycle);
				if (sameValue(current, value)) return;

				this._values.set(valueToSegments(system, value, granularity, hourCycle));
			});
		});

		// A field that loses its time segments should not keep a stale index pointing past the
		// end of the row.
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

	public placeholder(type: BrnDateSegmentType): string {
		return segmentPlaceholder(type);
	}

	/** What a segment shows: its padded value, or its placeholder while it is empty. */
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

	/** aria-valuenow. AM is 0 and PM is 1, since a spinbutton's value is a number. */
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
		this._applyFocus(segments[clamped]);
	}

	/**
	 * Move the DOM focus to follow the roving index, unless it is already there — the segment
	 * reports its own focus back to the field, and re-focusing from inside that would loop.
	 */
	private _applyFocus(type: BrnDateSegmentType): void {
		const element = this._elements.get(type);
		if (element && element.ownerDocument.activeElement !== element) element.focus();
	}

	/** Called by a segment that has just taken focus; moves the roving index onto it. */
	public focusSegment(type: BrnDateSegmentType): void {
		const index = this.indexOf(type);
		if (index >= 0 && index !== this._focusedIndex()) {
			this._focusedIndex.set(index);
			this._resetBuffer(type);
		}
	}

	public move(delta: number): void {
		// Left and right mean previous and next in the reading direction, so the field behaves
		// in an RTL page the way the rest of it does.
		//
		// Read from the element rather than from CDK's Directionality: that service takes its
		// value once and only updates when a Dir directive changes it, so an app that sets
		// dir on <html> at runtime — as the showcase's direction switch does — never reaches
		// it. The computed style is right whenever it is asked.
		const step = this._readingDirection() === 'rtl' ? -delta : delta;
		this.focusIndex(this._focusedIndex() + step);
	}

	private _readingDirection(): 'ltr' | 'rtl' {
		const element = this._host.nativeElement;
		const view = element.ownerDocument?.defaultView;
		if (!view) return 'ltr';

		return view.getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr';
	}

	public moveToEdge(edge: 'first' | 'last'): void {
		this.focusIndex(edge === 'first' ? 0 : this.segments().length - 1);
	}

	// ---------------------------------------------------------------- editing

	/** Up and down. An empty segment starts from today rather than from nothing. */
	public spin(type: BrnDateSegmentType, delta: 1 | -1): void {
		if (this.disabled() || this.readonly()) return;

		if (type === 'dayPeriod') {
			const current = this._values().dayPeriod;
			this._set('dayPeriod', current === 'AM' ? 'PM' : 'AM');
			return;
		}

		const range = this.range(type);
		const current = this._values()[type];

		if (current === null) {
			this._set(type, this._startingValue(type, range.min, range.max));
			return;
		}

		const span = range.max - range.min + 1;
		const next = ((current - range.min + delta + span) % span) + range.min;
		this._set(type, next);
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

	/**
	 * Take a pasted date, whatever shape it arrived in.
	 *
	 * A field people can only type into one digit at a time is a field they cannot paste a
	 * date into, and copying one out of a spreadsheet or a ticket is how half of them arrive.
	 */
	protected onPaste(event: ClipboardEvent): void {
		if (this.disabled() || this.readonly()) return;

		const text = event.clipboardData?.getData('text') ?? '';
		const parsed = parsePasted(this.system(), text, this.segments(), this.hourCycle());
		if (!parsed) return;

		// Only swallow the paste once it is understood, so an unreadable one still reaches
		// whatever else on the page might want it.
		event.preventDefault();

		const next: BrnDateSegmentValues = { ...this._values(), ...parsed };
		this._resetBuffer();
		this._values.set(next);
		this._commit(next);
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

	public clearAll(): void {
		if (this.disabled() || this.readonly()) return;

		this._resetBuffer();
		this._values.set({ ...EMPTY_SEGMENTS });
		this._emit(null);
	}

	private _startingValue(type: BrnDateSegmentType, min: number, max: number): number {
		const system = this.system();
		const parts = system.toParts(system.today());
		const today: Partial<Record<BrnDateSegmentType, number>> = {
			year: parts.year,
			month: parts.period + 1,
			day: parts.day,
			hour: this.hourCycle() === 12 ? 12 : 0,
			minute: 0,
			second: 0,
		};

		const candidate = today[type] ?? min;
		return Math.min(Math.max(candidate, min), max);
	}

	private _set(type: BrnDateSegmentType, value: number | 'AM' | 'PM' | null): void {
		const next: BrnDateSegmentValues = { ...this._values() };

		if (type === 'dayPeriod') {
			next.dayPeriod = value as 'AM' | 'PM' | null;
		} else {
			next[type] = value as number | null;
			// A day left over from a longer month has to come down with the month, or February
			// quietly holds a 31st.
			if ((type === 'month' || type === 'year') && next.day !== null) {
				next.day = Math.min(next.day, daysInPeriod(this.system(), next.year, next.month));
			}
		}

		this._values.set(next);
		this._commit(next);
	}

	private _commit(values: BrnDateSegmentValues): void {
		// A segment can hold a number that is in range for its own digits but not a real value
		// — a typed 0 in a month, waiting for its second digit — so the field has no value yet.
		for (const type of requiredSegments(this.granularity(), this.hourCycle())) {
			const value = values[type];
			if (value === null) return this._emit(null);
			if (type !== 'dayPeriod') {
				const range = segmentRange(this.system(), type, values, this.hourCycle());
				if ((value as number) < range.min) return this._emit(null);
			}
		}

		const date = segmentsToValue(this.system(), values, this.granularity(), this.hourCycle());
		if (date === null) return this._emit(null);

		// Deliberately not clamped here. Clamping on every keystroke fights the typist: the
		// first digit of a year is a year in its own right, so 1990 typed into a field bounded
		// to 2026 would snap to the bound four times over and the user would never get to the
		// end of their own input. The bounds are applied when focus leaves instead.
		this._emit(date);
	}

	/**
	 * Snap an out-of-range value into range once the user has finished with the field.
	 *
	 * Only when focus has actually left the whole group — moving between segments is still the
	 * same edit, and correcting halfway through it is the behaviour this avoids.
	 */
	protected onFocusOut(event: FocusEvent): void {
		const next = event.relatedTarget as Node | null;
		if (next && this._host.nativeElement.contains(next)) return;

		this.markTouched();

		const value = this.value();
		if (value === null) return;

		const clamped = clampToBounds(value, this.min(), this.max());
		if (!sameValue(clamped, value)) this._emit(clamped);
	}

	private _emit(date: BrnDateValue | null): void {
		if (sameValue(this.value(), date)) return;

		this.value.set(date);
		this._onChange(date);
		this.changed.emit(date);
	}

	private _resetBuffer(type: BrnDateSegmentType | null = null): void {
		this._buffer = '';
		this._bufferFor = type;
	}

	public markTouched(): void {
		this._onTouched();
	}

	// ---------------------------------------------------------------- forms

	private _onChange: (value: BrnDateValue | null) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public writeValue(value: BrnDateValue | null): void {
		this.value.set(value);
	}

	public registerOnChange(fn: (value: BrnDateValue | null) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabledByForm.set(isDisabled);
	}
}

/**
 * One segment.
 *
 * `role="spinbutton"`, which is what a value you can step through with the arrows is, and the
 * pattern screen readers announce as "Month, 9, spin button". The whole field is one tab stop
 * — the arrows move between segments — matching the Calendar's one-tab-stop grid rather than
 * making a date cost seven tab presses.
 */
@Directive({
	selector: '[brnDateSegment]',
	exportAs: 'brnDateSegment',
	host: {
		role: 'spinbutton',
		'[attr.tabindex]': 'field.disabled() ? null : field.isFocused(type()) ? 0 : -1',
		'[attr.aria-label]': 'field.label(type())',
		'[attr.aria-valuenow]': 'field.ariaValueNow(type())',
		'[attr.aria-valuetext]': 'field.ariaValueText(type())',
		'[attr.aria-valuemin]': 'field.range(type()).min',
		'[attr.aria-valuemax]': 'field.range(type()).max',
		'[attr.aria-disabled]': 'field.disabled() || null',
		'[attr.aria-readonly]': 'field.readonly() || null',
		'[attr.data-segment]': 'type()',
		'[attr.data-placeholder]': '!field.isFilled(type()) || null',
		'(focus)': 'field.focusSegment(type())',
		'(mousedown)': 'onMouseDown($event)',
		'(blur)': 'field.markTouched()',
		'(keydown)': 'onKeydown($event)',
	},
})
export class BrnDateSegment implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	/** Whichever segmented field this sits in — a date one, or a time one. */
	public readonly field = inject(BRN_SEGMENTED_FIELD);

	public readonly type = input.required<BrnDateSegmentType>({ alias: 'brnDateSegment' });

	public ngOnInit(): void {
		this.field.registerSegment(this.type(), this._el.nativeElement);
	}

	public ngOnDestroy(): void {
		this.field.unregisterSegment(this.type());
	}

	public get element(): HTMLElement {
		return this._el.nativeElement;
	}

	protected onMouseDown(event: MouseEvent): void {
		// Clicking a segment should land on it rather than putting a caret somewhere inside the
		// text, which is what a plain focusable span would otherwise do.
		event.preventDefault();
		if (this.field.disabled()) return;

		this.field.focusSegment(this.type());
		this._el.nativeElement.focus();
	}

	protected onKeydown(event: KeyboardEvent): void {
		const type = this.type();
		const field = this.field;

		if (event.altKey || event.ctrlKey || event.metaKey) return;

		switch (event.key) {
			case 'ArrowLeft':
				event.preventDefault();
				return field.move(-1);
			case 'ArrowRight':
				event.preventDefault();
				return field.move(1);
			case 'ArrowUp':
				event.preventDefault();
				return field.spin(type, 1);
			case 'ArrowDown':
				event.preventDefault();
				return field.spin(type, -1);
			case 'Home':
				event.preventDefault();
				return field.moveToEdge('first');
			case 'End':
				event.preventDefault();
				return field.moveToEdge('last');
			case 'Backspace':
			case 'Delete':
				event.preventDefault();
				return field.clear(type);
		}

		if (/^[0-9]$/.test(event.key)) {
			event.preventDefault();
			return field.typeDigit(type, event.key);
		}

		// A typed separator means the segment is finished, which is what it means on paper.
		if (isSeparatorKey(event.key)) {
			event.preventDefault();
			return field.move(1);
		}

		// a and p are how every native time field takes AM and PM, from anywhere in the field.
		if (event.key.toLowerCase() === 'a' || event.key.toLowerCase() === 'p') {
			if (field.hourCycle() !== 12) return;
			event.preventDefault();
			field.setDayPeriod(event.key.toLowerCase() === 'a' ? 'AM' : 'PM');
			field.focusIndex(field.indexOf('dayPeriod'));
		}
	}
}

/**
 * The hour cycle the locale uses, so a field with no explicit `hourCycle` reads the way the
 * rest of that locale's times do.
 */
function localeHourCycle(locale: string | undefined): BrnHourCycle {
	try {
		const parts = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).formatToParts(new Date(2026, 0, 1, 13));
		return parts.some((part) => part.type === 'dayPeriod') ? 12 : 24;
	} catch {
		return 24;
	}
}
