import {
	afterNextRender,
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	Injector,
	input,
	numberAttribute,
	viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BooleanInput, NumberInput } from '@angular/cdk/coercion';
import { type ClassValue } from 'clsx';
import {
	BRN_CALENDAR_SYSTEM,
	type BrnCalendarSystem,
	type BrnHourCycle,
} from '../../../brain/calendar-system/brn-calendar-system';
import { BrnGregorianCalendar } from '../../../brain/calendar-system/brn-gregorian-calendar';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnPopover } from '../../../brain/popover/brn-popover';
import { BrnPopoverContent } from '../../../brain/popover/brn-popover-content';
import { BrnPopoverTrigger } from '../../../brain/popover/brn-popover-trigger';
import { BrnRange } from '../../../brain/range/brn-range';
import {
	type BrnTimeGranularity,
	type BrnTimeOfDay,
	formatTime,
} from '../../../brain/time-field/brn-time-field-parts';
import { HlmInputGroup, HlmInputGroupButton } from '../../input-group/directives/hlm-input-group';
import { HlmTimeField } from '../../time-field/components/hlm-time-field';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

/**
 * A start and an end time in one control: two typed time fields in a single input group, with
 * a list for whichever end is being filled.
 *
 * The end list starts at the start time and says how long each option makes the range, because
 * "two hours" is what the user is actually choosing when they pick an end — the clock time is
 * the arithmetic they would otherwise be doing in their head.
 *
 * Separate from the Date Range Picker because a time range on one day — shop hours, a session
 * slot — has no date to hang on. They share the range rules and nothing else.
 */
@Component({
	selector: 'hlm-time-range-picker',
	exportAs: 'hlmTimeRangePicker',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [BrnPopover, BrnPopoverContent, BrnPopoverTrigger, HlmInputGroup, HlmInputGroupButton, HlmTimeField],
	hostDirectives: [
		{
			directive: BrnRange,
			inputs: ['start', 'end', 'min', 'max', 'valueDisabled'],
			outputs: ['startChange', 'endChange', 'changed'],
		},
	],
	host: {
		'[class]': 'hostClass()',
		'[attr.aria-invalid]': 'range.isBackwards() || null',
		'(focusout)': 'onFocusOut($event)',
	},
	template: `
		<brn-popover #popover side="bottom" align="start" [sideOffset]="6">
			<div
				*brnPopoverContent
				role="listbox"
				[attr.aria-label]="range.activeEnd() === 'start' ? startLabel() : endLabel()"
				class="max-h-64 w-[14rem] overflow-y-auto rounded-forge-default bg-forge-popover-background-color p-1 shadow-md outline outline-forge-border-color-default"
			>
				@for (option of options(); track option.value) {
					<button
						type="button"
						role="option"
						[attr.data-time]="option.value"
						[attr.aria-selected]="option.selected"
						[disabled]="option.disabled"
						[class]="optionClass(option.selected)"
						(click)="onPicked(option.value, popover)"
					>
						<span>{{ option.label }}</span>
						@if (option.duration) {
							<span class="ms-auto text-xs text-forge-text-color-subtle">{{ option.duration }}</span>
						}
					</button>
				} @empty {
					<p class="m-0 px-2 py-1.5 text-sm text-forge-text-color-subtle">No times in range.</p>
				}
			</div>
		</brn-popover>

		<div hlmInputGroup #group [size]="size()" [error]="invalid()">
			<hlm-time-field
				[value]="range.start()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[granularity]="granularity()"
				[hourCycle]="hourCycle()"
				[disabled]="disabled()"
				[attr.aria-label]="startLabel()"
				(changed)="range.setEnd('start', $event)"
				(focusin)="range.focusEnd('start')"
			/>

			<span aria-hidden="true" class="flex items-center px-0.5 text-forge-text-color-subtle">–</span>

			<hlm-time-field
				[value]="range.end()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[granularity]="granularity()"
				[hourCycle]="hourCycle()"
				[disabled]="disabled()"
				[attr.aria-label]="endLabel()"
				(changed)="range.setEnd('end', $event)"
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
					<circle cx="8" cy="8" r="6" />
					<path d="M8 4.5V8l2.5 1.5" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</button>
		</div>
	`,
})
export class HlmTimeRangePicker {
	protected readonly range = inject(BrnRange, { self: true });
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });
	private readonly _injectedSystem = inject(BRN_CALENDAR_SYSTEM, { optional: true });
	private readonly _injector = inject(Injector);
	private readonly _document = inject(DOCUMENT);
	private readonly _popover = viewChild.required(BrnPopover);

	public readonly locale = input<string | undefined>(undefined);
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);
	public readonly granularity = input<BrnTimeGranularity>('minute');
	public readonly hourCycle = input<BrnHourCycle | undefined>(undefined);
	public readonly step = input<number, NumberInput>(30, { transform: numberAttribute });
	// booleanAttribute, so a bare `disabled` on the element means what it looks like.
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly startLabel = input('Start time');
	public readonly endLabel = input('End time');
	public readonly openLabel = input('Choose a time');
	public readonly size = input<'sm' | 'default' | 'lg'>('default');
	public readonly error = input(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block min-w-[16rem]', this.userClass()));

	protected readonly system = computed<BrnCalendarSystem>(
		() => this.calendarSystem() ?? this._injectedSystem ?? new BrnGregorianCalendar(this.locale()),
	);

	private readonly _effectiveHourCycle = computed<BrnHourCycle>(
		() => this.hourCycle() ?? (this.system().hoursInDay === 24 ? 12 : 24),
	);

	private readonly _secondsInDay = computed(() => {
		const system = this.system();
		return system.hoursInDay * system.minutesInHour * system.secondsInMinute;
	});

	/**
	 * The times on offer for whichever end is being filled.
	 *
	 * Filling the end, the list begins after the start and carries the length each option
	 * makes the range — "two hours" is what the user is choosing, and the clock time is the
	 * arithmetic they would otherwise do themselves.
	 */
	protected readonly options = computed(() => {
		const system = this.system();
		const stride = Math.max(this.step(), 1) * system.secondsInMinute;
		const hourCycle = this._effectiveHourCycle();
		const granularity = this.granularity();

		const fillingEnd = this.range.activeEnd() === 'end' && this.range.start() !== null;
		const start = this.range.start();

		const lower = fillingEnd ? (start as number) + stride : (this.range.min() ?? 0);
		const upper = this.range.max() ?? this._secondsInDay() - 1;
		const current = fillingEnd ? this.range.end() : start;

		const options: { value: BrnTimeOfDay; label: string; duration: string | null; selected: boolean; disabled: boolean }[] = [];
		for (let time = 0; time < this._secondsInDay(); time += stride) {
			if (time < lower || time > upper) continue;

			options.push({
				value: time,
				label: formatTime(system, time, granularity, hourCycle),
				duration: fillingEnd ? this._describeSpan(time - (start as number)) : null,
				selected: current === time,
				disabled: this.range.isDisabled(time),
			});
		}

		return options;
	});

	/** "1 hr 30 min", in the system's own hours and minutes. */
	private _describeSpan(seconds: number): string {
		const system = this.system();
		const perMinute = system.secondsInMinute;
		const perHour = perMinute * system.minutesInHour;

		const hours = Math.floor(seconds / perHour);
		const minutes = Math.floor((seconds % perHour) / perMinute);

		if (hours === 0) return `${minutes} min`;
		return minutes === 0 ? `${hours} hr` : `${hours} hr ${minutes} min`;
	}

	protected optionClass(selected: boolean): string {
		return hlm(
			'flex w-full cursor-pointer items-center gap-2 rounded-forge-default px-2 py-1.5 text-start text-sm tabular-nums',
			'text-forge-text-color-default hover:bg-forge-core-inverse/5',
			'disabled:pointer-events-none disabled:opacity-40',
			FOCUS_OUTLINE,
			'focus-visible:outline-offset-[-2px]',
			selected ? 'bg-forge-primary text-forge-primary-background-text hover:bg-forge-primary' : '',
		);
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

	protected onPicked(time: BrnTimeOfDay, popover: BrnPopover): void {
		this.range.select(time);

		// Filling the start leaves the list open on the end, which is the next thing the user
		// is going to do anyway. Filling the end finishes the job.
		if (this.range.activeEnd() === 'start') popover.close();
	}

	constructor() {
		effect(() => {
			if (this._popover().stateComputed() !== 'open') return;

			afterNextRender(() => this._scrollToSelected(), { injector: this._injector });
		});
	}

	private _scrollToSelected(): void {
		const selected = this._document.querySelector<HTMLElement>(
			'.cdk-overlay-pane [role="listbox"] [aria-selected="true"]',
		);
		selected?.scrollIntoView({ block: 'center' });
	}
}
