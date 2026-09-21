import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	input,
	model,
	output,
	untracked,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { type ClassValue } from 'clsx';
import {
	BRN_CALENDAR_SYSTEM,
	type BrnCalendarSystem,
	type BrnDateGranularity,
	type BrnDayNumber,
	type BrnHourCycle,
} from '../../../brain/calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../../../brain/calendar-system/brn-gregorian-calendar';
import { type BrnDateValue, dayOf, secondsOf } from '../../../brain/date-field/brn-date-field-parts';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnPopover } from '../../../brain/popover/brn-popover';
import { BrnPopoverContent } from '../../../brain/popover/brn-popover-content';
import { BrnPopoverTrigger } from '../../../brain/popover/brn-popover-trigger';
import { BrnRange, type BrnRangeValue } from '../../../brain/range/brn-range';
import { HlmCalendar } from '../../calendar/components/hlm-calendar';
import { HlmDateField } from '../../date-field/components/hlm-date-field';
import { HlmInputGroup, HlmInputGroupButton } from '../../input-group/directives/hlm-input-group';
import { hlm } from '../../../helpers/hlm';

/** A start and an end, each a day number or a day with a time. */
export interface BrnDateRangeValue {
	readonly start: BrnDateValue | null;
	readonly end: BrnDateValue | null;
}

/**
 * A start and an end in one control: two typed date fields in a single input group, with a
 * calendar that shades the span between them.
 *
 * One group rather than two pickers side by side, because a range is one value. Two separate
 * controls leave the ordering rule to the caller, and the caller forgets — which is how a
 * range that runs backwards reaches a server.
 *
 * Raising `granularity` gives both ends a time as well, so a range can run from an evening
 * into the small hours of the next day.
 */
@Component({
	selector: 'hlm-date-range-picker',
	exportAs: 'hlmDateRangePicker',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		BrnPopover,
		BrnPopoverContent,
		BrnPopoverTrigger,
		HlmCalendar,
		HlmDateField,
		HlmInputGroup,
		HlmInputGroupButton,
	],
	hostDirectives: [BrnRange],
	host: {
		'[class]': 'hostClass()',
		'[attr.aria-invalid]': 'range.isBackwards() || null',
		'(focusout)': 'onFocusOut($event)',
	},
	template: `
		<brn-popover #popover side="bottom" align="start" [sideOffset]="6">
			<div
				*brnPopoverContent
				class="overflow-hidden rounded-forge-default bg-forge-popover-background-color shadow-md outline outline-forge-border-color-default"
			>
				<hlm-calendar
					[value]="null"
					[rangeStart]="rangeStartDay()"
					[rangeEnd]="rangeEndDay()"
					[min]="minDay()"
					[max]="maxDay()"
					[weekStartsOn]="weekStartsOn()"
					[locale]="locale()"
					[calendarSystem]="calendarSystem()"
					[dateDisabled]="valueDisabled()"
					class="border-0"
					(changed)="onPicked($event)"
					(dayHovered)="onHovered($event)"
				/>
			</div>
		</brn-popover>

		<div hlmInputGroup #group [size]="size()" [error]="invalid()">
			<hlm-date-field
				[value]="start()"
				[min]="min()"
				[max]="max()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[granularity]="granularity()"
				[hourCycle]="hourCycle()"
				[disabled]="disabled()"
				[attr.aria-label]="startLabel()"
				(changed)="onTyped('start', $event)"
				(focusin)="range.focusEnd('start')"
			/>

			<span aria-hidden="true" class="flex items-center px-0.5 text-forge-text-color-subtle">–</span>

			<hlm-date-field
				[value]="end()"
				[min]="min()"
				[max]="max()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[granularity]="granularity()"
				[hourCycle]="hourCycle()"
				[disabled]="disabled()"
				[attr.aria-label]="endLabel()"
				(changed)="onTyped('end', $event)"
				(focusin)="range.focusEnd('end')"
			/>

			<button
				hlmInputGroupButton
				type="button"
				[disabled]="disabled()"
				[attr.aria-label]="openLabel()"
				[brnPopoverTriggerFor]="popover"
				[brnPopoverAttachTo]="group"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					stroke-width="1.3"
					class="size-4"
				>
					<rect x="2" y="3.25" width="12" height="10.5" rx="1.5" />
					<path d="M2 6.5h12M5.5 2v2.5M10.5 2v2.5" stroke-linecap="round" />
				</svg>
			</button>
		</div>
	`,
})
export class HlmDateRangePicker {
	protected readonly range = inject(BrnRange, { self: true });
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });

	/**
	 * The two ends. A day number while the granularity is the day, and a `{ day, time }`
	 * instant once it is not — the same value the Date Field and Date Picker hand back.
	 */
	public readonly start = model<BrnDateValue | null>(null);
	public readonly end = model<BrnDateValue | null>(null);

	public readonly min = input<BrnDateValue | null>(null);
	public readonly max = input<BrnDateValue | null>(null);

	/** Called per day; return true to refuse it as either end. */
	public readonly valueDisabled = input<((day: BrnDayNumber) => boolean) | null>(null);

	/** How far down the typed fields go: to the day, the minute or the second. */
	public readonly granularity = input<BrnDateGranularity>('day');
	public readonly hourCycle = input<BrnHourCycle | undefined>(undefined);

	public readonly weekStartsOn = input<number>(1);
	public readonly locale = input<string | undefined>(undefined);
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Each field is named separately: "Start date" and "End date" say which is which. */
	public readonly startLabel = input('Start date');
	public readonly endLabel = input('End date');
	public readonly openLabel = input('Open calendar');
	public readonly size = input<'sm' | 'default' | 'lg'>('default');
	public readonly error = input(false);

	public readonly changed = output<BrnDateRangeValue>();

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block min-w-[20rem]', this.userClass()));

	private readonly _system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	private readonly _secondsInDay = computed(() => {
		const system = this._system();
		return system.hoursInDay * system.minutesInHour * system.secondsInMinute;
	});

	protected readonly minDay = computed(() => toDay(this.min()));
	protected readonly maxDay = computed(() => toDay(this.max()));
	protected readonly rangeStartDay = computed(() => this._toDayNumber(this.range.start()));
	protected readonly rangeEndDay = computed(() => this._toDayNumber(this.range.effectiveEnd()));

	constructor() {
		// The range works in one number per end, because comparing, subtracting and asking what
		// lies between are all arithmetic. A day with a time is two numbers, so it is folded
		// into one here — seconds from the same day zero the day numbers count from — and
		// unfolded again on the way out.
		effect(() => {
			const start = this._toComparable(this.start());
			const end = this._toComparable(this.end());

			untracked(() => {
				if (this.range.start() !== start) this.range.start.set(start);
				if (this.range.end() !== end) this.range.end.set(end);
			});
		});

		// Remember each end's time of day as it is set, so it survives the date being cleared.
		effect(() => {
			const start = this.start();
			const end = this.end();

			untracked(() => {
				if (start !== null) this._lastTime.start = secondsOf(start);
				if (end !== null) this._lastTime.end = secondsOf(end);
			});
		});

		this.range.changed.subscribe((value: BrnRangeValue) => this._pullFromRange(value));
	}

	private _pullFromRange(value: BrnRangeValue): void {
		const start = this._fromComparable(value.start);
		const end = this._fromComparable(value.end);

		let moved = false;
		if (!sameValue(this.start(), start)) {
			this.start.set(start);
			moved = true;
		}
		if (!sameValue(this.end(), end)) {
			this.end.set(end);
			moved = true;
		}

		if (moved) this.changed.emit({ start, end });
	}

	private _toComparable(value: BrnDateValue | null): number | null {
		if (value === null) return null;
		return dayOf(value) * this._secondsInDay() + secondsOf(value);
	}

	private _fromComparable(value: number | null): BrnDateValue | null {
		if (value === null) return null;

		const perDay = this._secondsInDay();
		const day = Math.floor(value / perDay);
		// A date-only range hands back the bare day number it was given, rather than an instant
		// at midnight that every caller would then have to unwrap.
		return this.granularity() === 'day' ? day : { day, time: value - day * perDay };
	}

	private _toDayNumber(value: number | null): BrnDayNumber | null {
		return value === null ? null : Math.floor(value / this._secondsInDay());
	}

	/**
	 * The time each end last carried, remembered even while that end has no date.
	 *
	 * Choosing a new start clears the end — that is what starting a range means — and without
	 * this the end's time went with it: a session set to run until 2am came back ending at
	 * midnight the moment its start was moved. The time of day is something the user set, and
	 * clearing the date is not a reason to forget it.
	 */
	private readonly _lastTime: Record<'start' | 'end', number> = { start: 0, end: 0 };

	private _timeOn(which: 'start' | 'end'): number {
		const value = which === 'start' ? this.start() : this.end();
		return value === null ? this._lastTime[which] : secondsOf(value);
	}

	protected onTyped(which: 'start' | 'end', value: unknown): void {
		this.range.setEnd(which, this._toComparable((value ?? null) as BrnDateValue | null));
	}

	protected onPicked(day: BrnDayNumber | null): void {
		if (day === null) return;

		// Keep whatever time that end already carried: the calendar only knows about days, and
		// dropping the time it does not know about is how an evening quietly becomes midnight.
		const which = this.range.activeEnd();
		this.range.select(day * this._secondsInDay() + this._timeOn(which));
	}

	protected onHovered(day: BrnDayNumber | null): void {
		this.range.setPreview(day === null ? null : day * this._secondsInDay());
	}

	/**
	 * Put the two ends the right way round once the user has finished, not while they type.
	 * Only when focus has actually left the control — moving between the two fields is still
	 * the same edit.
	 */
	protected onFocusOut(event: FocusEvent): void {
		const next = event.relatedTarget as Node | null;
		if (next && this._host.nativeElement.contains(next)) return;

		this.range.normalise();
	}
}

function toDay(value: BrnDateValue | null): BrnDayNumber | null {
	return value === null ? null : dayOf(value);
}

function sameValue(a: BrnDateValue | null, b: BrnDateValue | null): boolean {
	if (a === null || b === null) return a === b;
	return dayOf(a) === dayOf(b) && secondsOf(a) === secondsOf(b);
}
