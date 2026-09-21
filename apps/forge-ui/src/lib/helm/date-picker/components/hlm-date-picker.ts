import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnDatePicker } from '../../../brain/date-picker/brn-date-picker';
import type { BrnDateGranularity, BrnHourCycle } from '../../../brain/calendar-system/brn-calendar-system';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnPopover } from '../../../brain/popover/brn-popover';
import { BrnPopoverContent } from '../../../brain/popover/brn-popover-content';
import { BrnPopoverTrigger } from '../../../brain/popover/brn-popover-trigger';
import { HlmCalendar } from '../../calendar/components/hlm-calendar';
import { HlmDateField } from '../../date-field/components/hlm-date-field';
import { HlmInputGroup, HlmInputGroupButton } from '../../input-group/directives/hlm-input-group';
import type { BrnDayNumber } from '../../../brain/calendar-system/brn-calendar-system';
import { type BrnDateValue, dayOf } from '../../../brain/date-field/brn-date-field-parts';
import { hlm } from '../../../helpers/hlm';

/**
 * A date you can type or pick: a segmented field with a calendar button welded to the end of
 * it, opening the calendar in a popover.
 *
 * Assembled rather than left to the consumer: a date picker is always the same pieces wired
 * the same way, and making everyone re-wire a field, a popover, a trigger and a calendar
 * invites each use to get the ARIA slightly different. The pieces stay exported, so an unusual
 * layout can still compose them by hand.
 *
 * Both halves edit one value. Typing a complete date moves the calendar to it; picking a day
 * fills the segments and keeps whatever time was already there.
 */
@Component({
	selector: 'hlm-date-picker',
	exportAs: 'hlmDatePicker',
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
	hostDirectives: [
		{
			directive: BrnDatePicker,
			inputs: [
				'value',
				'min',
				'max',
				'weekStartsOn',
				'locale',
				'dateDisabled',
				'calendarSystem',
				'granularity',
				'hourCycle',
				'disabled',
			],
			outputs: ['valueChange', 'changed'],
		},
	],
	host: {
		'[class]': 'hostClass()',
	},
	template: `
		<brn-popover #popover side="bottom" align="start" [sideOffset]="6">
			<div
				*brnPopoverContent
				class="overflow-hidden rounded-forge-default bg-forge-popover-background-color shadow-md outline outline-forge-border-color-default"
			>
				<hlm-calendar
					[value]="picker.day()"
					[min]="minDay()"
					[max]="maxDay()"
					[weekStartsOn]="picker.weekStartsOn()"
					[locale]="picker.locale()"
					[calendarSystem]="picker.calendarSystem()"
					[dateDisabled]="picker.dateDisabled()"
					class="border-0"
					(changed)="onPicked($event, popover)"
				/>
			</div>
		</brn-popover>

		<div hlmInputGroup #group [size]="size()" [error]="invalid()">
			<hlm-date-field
				[value]="picker.value()"
				[min]="picker.min()"
				[max]="picker.max()"
				[locale]="picker.locale()"
				[calendarSystem]="picker.calendarSystem()"
				[granularity]="picker.granularity()"
				[hourCycle]="picker.hourCycle()"
				[disabled]="picker.disabled()"
				[attr.aria-label]="labelledBy() ? null : label()"
				[attr.aria-labelledby]="labelledBy() ?? null"
				(changed)="picker.setValue($event)"
			/>

			<button
				hlmInputGroupButton
				type="button"
				[disabled]="picker.disabled()"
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
export class HlmDatePicker {
	protected readonly picker = inject(BrnDatePicker, { self: true });
	private readonly _field = inject(BRN_FORM_FIELD_STATE, { optional: true });

	/** The field's accessible name. The segments name themselves; this names the group. */
	public readonly label = input('Date');
	/**
	 * The id of a visible label to be named by instead.
	 *
	 * A segmented field is not a labelable element, so a `<label for>` pointing at it does
	 * nothing at all — the name has to come across as aria-labelledby.
	 */
	public readonly labelledBy = input<string | undefined>(undefined);
	/** The calendar button's accessible name. */
	public readonly openLabel = input('Open calendar');
	public readonly size = input<'sm' | 'default' | 'lg'>('default');
	public readonly error = input(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	/** The calendar only deals in days, so the bounds reach it with their time dropped. */
	protected readonly minDay = computed(() => toDay(this.picker.min()));
	protected readonly maxDay = computed(() => toDay(this.picker.max()));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block min-w-[14rem]', this.userClass()));

	/** Choosing a day is the whole point of the overlay, so it closes with the choice. */
	protected onPicked(date: BrnDayNumber | null, popover: BrnPopover): void {
		this.picker.select(date);
		popover.close();
	}
}

/** Kept for the granularity types, so callers can annotate their own inputs. */
export type { BrnDateGranularity, BrnHourCycle };

function toDay(value: BrnDateValue | null): BrnDayNumber | null {
	return value === null ? null : dayOf(value);
}
