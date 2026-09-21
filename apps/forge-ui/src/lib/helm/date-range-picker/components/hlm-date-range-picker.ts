import { booleanAttribute, ChangeDetectionStrategy, Component, computed, ElementRef, inject, input } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { type ClassValue } from 'clsx';
import type { BrnCalendarSystem, BrnDayNumber } from '../../../brain/calendar-system/brn-calendar-system';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { BrnPopover } from '../../../brain/popover/brn-popover';
import { BrnPopoverContent } from '../../../brain/popover/brn-popover-content';
import { BrnPopoverTrigger } from '../../../brain/popover/brn-popover-trigger';
import { BrnRange } from '../../../brain/range/brn-range';
import { HlmCalendar } from '../../calendar/components/hlm-calendar';
import { HlmDateField } from '../../date-field/components/hlm-date-field';
import { HlmInputGroup, HlmInputGroupButton } from '../../input-group/directives/hlm-input-group';
import { hlm } from '../../../helpers/hlm';

/**
 * A start and an end in one control: two typed date fields in a single input group, with a
 * calendar that shades the span between them.
 *
 * One group rather than two pickers side by side, because a range is one value. Two separate
 * controls leave the ordering rule to the caller, and the caller forgets — which is how a
 * range that runs backwards reaches a server.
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
				class="overflow-hidden rounded-forge-default bg-forge-popover-background-color shadow-md outline outline-forge-border-color-default"
			>
				<hlm-calendar
					[value]="null"
					[rangeStart]="range.start()"
					[rangeEnd]="range.effectiveEnd()"
					[min]="range.min()"
					[max]="range.max()"
					[weekStartsOn]="weekStartsOn()"
					[locale]="locale()"
					[calendarSystem]="calendarSystem()"
					[dateDisabled]="range.valueDisabled()"
					class="border-0"
					(changed)="onPicked($event)"
					(dayHovered)="range.setPreview($event)"
				/>
			</div>
		</brn-popover>

		<div hlmInputGroup #group [size]="size()" [error]="invalid()">
			<hlm-date-field
				[value]="range.start()"
				[min]="range.min()"
				[max]="range.max()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[disabled]="disabled()"
				[attr.aria-label]="startLabel()"
				(changed)="range.setEnd('start', asDay($event))"
				(focusin)="range.focusEnd('start')"
			/>

			<span aria-hidden="true" class="flex items-center px-0.5 text-forge-text-color-subtle">–</span>

			<hlm-date-field
				[value]="range.end()"
				[min]="range.min()"
				[max]="range.max()"
				[locale]="locale()"
				[calendarSystem]="calendarSystem()"
				[disabled]="disabled()"
				[attr.aria-label]="endLabel()"
				(changed)="range.setEnd('end', asDay($event))"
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

	public readonly weekStartsOn = input<number>(1);
	public readonly locale = input<string | undefined>(undefined);
	public readonly calendarSystem = input<BrnCalendarSystem | undefined>(undefined);
	// booleanAttribute, so a bare `disabled` on the element means what it looks like.
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Each field is named separately: "Start date" and "End date" say which is which. */
	public readonly startLabel = input('Start date');
	public readonly endLabel = input('End date');
	public readonly openLabel = input('Open calendar');
	public readonly size = input<'sm' | 'default' | 'lg'>('default');
	public readonly error = input(false);

	protected readonly invalid = computed(() => this.error() || (this._field?.invalid() ?? false));

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly hostClass = computed(() => hlm('inline-block min-w-[20rem]', this.userClass()));

	/** The fields are date-only here, so a value is always a day number. */
	protected asDay(value: unknown): BrnDayNumber | null {
		return typeof value === 'number' ? value : null;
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

	protected onPicked(day: BrnDayNumber | null): void {
		if (day === null) return;
		this.range.select(day);
	}
}
