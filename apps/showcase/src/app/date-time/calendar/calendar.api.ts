import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Calendar: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const CALENDAR_DOC: ComponentDoc = {
	id: 'calendar',
	title: 'Calendar',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc0kmn1',
	layers: { helm: true, brain: true },
	lead: 'A month grid with a full keyboard contract, min and max bounds and per-day disabling. One tab stop, not thirty-one: Tab reaches the calendar and the arrow keys move within it.',
	importLine: "import { BrnGregorianCalendar, HlmCalendar } from '@forge-ui';",
	brainLine: "import { BrnCalendar } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmCalendar } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmCalendar],
  template: \`
    <hlm-calendar [(value)]="date" />

    <!-- bounded, and weekends unselectable -->
    <hlm-calendar
      [(value)]="booking"
      [min]="today"
      [max]="inThreeMonths"
      [dateDisabled]="isWeekend"
    />
  \`,
})
export class Demo {
  private readonly gregorian = new BrnGregorianCalendar();

  /** A day number, not a Date: days counted from this calendar's day zero. */
  protected readonly date = signal<number | null>(this.gregorian.today());
  protected readonly booking = signal<number | null>(null);

  protected readonly today = this.gregorian.today();
  protected readonly inThreeMonths = this.today + 90;

  protected readonly isWeekend = (day: number) => [0, 6].includes(this.gregorian.dayOfWeek(day));
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-calendar formControlName="date" />`,
	props: [
		{
			name: 'value',
			type: 'BrnDayNumber | null',
			def: 'null',
			desc: 'The selected day, two-way with [(value)]. Always normalised to the start of the day.',
		},
		{
			name: 'min / max',
			type: 'BrnDayNumber | null',
			def: 'null',
			desc: 'Inclusive bounds. Time of day is ignored, so a max of today at 00:01 still allows all of today.',
		},
		{
			name: 'dateDisabled',
			type: '(day: BrnDayNumber) => boolean',
			def: 'null',
			desc: 'Called per day; return true to make it unselectable. Use it for weekends, holidays or taken slots.',
		},
		{
			name: 'weekStartsOn',
			type: '0 | 1 | … | 6',
			def: '1',
			desc: 'Which weekday the grid starts on. 0 is Sunday; the default is Monday.',
		},
		{
			name: 'locale',
			type: 'string | undefined',
			def: 'undefined',
			desc: 'Passed to Intl for the weekday and month names. Undefined uses the browser locale.',
		},
		{
			name: '(monthChanged)',
			type: 'output<BrnDayNumber>',
			def: '—',
			desc: 'Emits the first of the displayed month whenever the view pages. Useful for fetching that month.',
		},
		{ name: '(changed)', type: 'output<BrnDayNumber | null>', def: '—', desc: 'Emits the newly selected day.' },
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Which calendar the grid is drawn in. See Calendar Systems — the grid takes its column count, period lengths and names from it.',
		},
	],
	dos: [
		'Set min and max when the range is genuinely bounded — it disables the paging buttons at the edges too.',
		'Use dateDisabled for days that exist but cannot be picked, and min/max for days outside the range entirely.',
		'Listen to monthChanged to load availability for the month the user is looking at.',
	],
	donts: [
		"Don't use a calendar for a date far from today, like a birth date — typed input is faster.",
		"Don't rely on colour alone to mark today; it is underlined as well for that reason.",
		"Don't put a calendar inline when it is only occasionally needed — pair it with a Date Picker.",
	],
	notes: [
		'Breaking, as of the calendar-system change: the value is a day number — an integer count of days from the calendar\u2019s day zero — rather than a Date. Use dayFromDate and dateFromDay to convert at the edges.',
	],
	a11y: [
		'One tab stop: only the focused day is tabbable, and it is remembered, so returning to the calendar lands where you left rather than at the first of the month.',
		'Arrows move by a day and a week, Home and End reach the ends of the week, and PageUp and PageDown move by a month. Moving focus never selects — Enter or Space does.',
		'Arrowing past the edge of the month pages the view and keeps going, so the grid boundary is not a wall.',
		'Today carries aria-current="date" and the selected day aria-selected, and today is underlined rather than filled so the two never look alike.',
		'The month heading is aria-live, so paging is announced without moving focus.',
	],
};
