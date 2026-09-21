import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Date Range Picker: everything `<docs-page>` renders below the live
 * examples — the lead, the usage snippet, the props table, the do/don't cards and the a11y
 * notes.
 */

export const DATE_RANGE_PICKER_DOC: ComponentDoc = {
	id: 'date-range-picker',
	title: 'Date Range Picker',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc4cg39',
	layers: { helm: true, brain: true },
	lead: 'A start and an end in one control: two typed date fields in a single input group, and a calendar that shades the span between them. Raise the granularity and both ends carry a time, so a range can run from an evening into the small hours of the next day. Built on the same BrnRange primitive as the Time Range Picker — both are two numbers with an ordering rule. Custom to Forge UI.',
	importLine: "import { HlmDateRangePicker } from '@forge-ui';",
	brainLine: "import { BrnRange } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmDateRangePicker } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmDateRangePicker],
  template: \`
    <hlm-date-range-picker [(start)]="start" [(end)]="end" />

    <!-- with time on both ends -->
    <hlm-date-range-picker
      [(start)]="from"
      [(end)]="to"
      granularity="minute"
      [hourCycle]="24"
    />

    <!-- bounded, weekends refused -->
    <hlm-date-range-picker
      [(start)]="from"
      [(end)]="to"
      [min]="today"
      [max]="today + 90"
      [valueDisabled]="isWeekend"
    />
  \`,
})
export class Demo {
  private readonly gregorian = new BrnGregorianCalendar();

  /** Day numbers, so the length of a range is a subtraction. */
  protected readonly start = signal<number | null>(null);
  protected readonly end = signal<number | null>(null);
  protected readonly from = signal<number | null>(null);
  protected readonly to = signal<number | null>(null);

  protected readonly today = this.gregorian.today();
  protected readonly isWeekend = (d: number) => [0, 6].includes(this.gregorian.dayOfWeek(d));
}`,
	props: [
		{
			name: 'start / end',
			type: 'BrnDayNumber | BrnInstant | null',
			def: 'null',
			desc: 'The two ends, both two-way. Day numbers while the granularity is the day, and { day, time } instants once it is not — the same value the Date Field and Date Picker hand back.',
		},
		{
			name: 'granularity',
			type: "'day' | 'minute' | 'second'",
			def: "'day'",
			desc: 'How far down the two fields go. Above the day, picking in the calendar keeps the time that end already carried.',
		},
		{
			name: 'hourCycle',
			type: '12 | 24',
			def: 'locale',
			desc: 'Which clock the hour segments use. Twelve adds an AM/PM segment to each end.',
		},
		{
			name: 'min / max',
			type: 'BrnDayNumber | BrnInstant | null',
			def: 'null',
			desc: 'Bounds on both ends. The calendar reads the day from them and ignores any time.',
		},
		{
			name: 'valueDisabled',
			type: '(day: number) => boolean',
			def: 'null',
			desc: 'Called per day; return true to refuse it as either end.',
		},
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Which calendar both fields and the grid are read in. A Realms range spanning a festival day shades it like any other.',
		},
		{ name: 'startLabel / endLabel', type: 'string', def: "'Start date' / 'End date'", desc: 'The accessible name of each field. They are named separately so a screen reader says which is which.' },
		{ name: 'weekStartsOn / locale / size / error', type: '—', def: '—', desc: 'As Date Picker.' },
		{ name: '(changed)', type: 'output<{ start, end }>', def: '—', desc: 'Emits both ends whenever either moves.' },
	],
	keyboard: [
		'Tab — start field, end field, calendar button',
		'Left / Right — between the segments of the focused field',
		'Up / Down — change the focused segment',
		'Arrows in the calendar — move by a day and a week, as ever',
		'Enter / Space — take the focused day as the next end',
	],
	dos: [
		'Let the first pick set the start and the second the end — a pick before the start moves the start, rather than being refused.',
		'Use day numbers to measure the span: end − start is the length, with no date library involved.',
		'Set min and max when the range is bounded; both ends respect them.',
		'Raise the granularity for a span that needs a time — a session running past midnight is one range, not two dates and two times.',
	],
	donts: [
		'Don’t wire up two separate Date Pickers — the ordering rule then lives with the caller, and a range that runs backwards reaches the server.',
		'Don’t rely on the calendar alone; typing an end is faster when it is months away.',
		'Don’t store the two ends as formatted strings. Numbers sort and subtract.',
		'Don’t reach for a Time Range Picker to add times to a date range — that one is for a span inside a single day, with no date at all.',
	],
	a11y: [
		'The two fields are separate groups of spinbuttons, named "Start date" and "End date", so it is always clear which one focus is in.',
		'The calendar marks the two ends with aria-selected, and the days between carry data-in-range for styling rather than an ARIA claim that would be noise on every cell.',
		'The span shades on hover before the end is committed, so the range being chosen is visible while it is being chosen.',
		'One tab stop per field and one for the button — the arrows move within.',
	],
};
