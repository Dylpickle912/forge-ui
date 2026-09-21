import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Calendar Systems: everything `<docs-page>` renders below the live example
 * — the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const CALENDAR_SYSTEMS_DOC: ComponentDoc = {
	id: 'calendar-systems',
	title: 'Calendar Systems',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc4b8d7',
	layers: { helm: false, brain: true },
	lead: 'Calendar, Date Field and Date Picker hold day numbers and know no calendar facts of their own. How long a year runs, how many periods it has, how long a week is and what any of them are called all come from a calendar system — so the same three elements draw a Gregorian month and a Realms tenday.',
	importLine: "import { BrnGregorianCalendar } from '@forge-ui';",
	brainLine: "import { BRN_CALENDAR_SYSTEM, BrnCalendarSystem } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { BrnGregorianCalendar, HlmCalendar } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmCalendar],
  template: \`
    <!-- nothing to configure: Gregorian is the default -->
    <hlm-calendar [(value)]="day" />

    <!-- or a calendar of your own, per element -->
    <hlm-calendar [calendarSystem]="harptos" [(value)]="day" />
  \`,
})
export class Demo {
  private readonly gregorian = new BrnGregorianCalendar();
  protected readonly harptos = new HarptosCalendar();

  /** A day number: an integer count of days from the system's day zero. */
  protected readonly day = signal<number | null>(this.gregorian.today());
}

// or for a whole application, once:
// providers: [{ provide: BRN_CALENDAR_SYSTEM, useClass: HarptosCalendar }]`,
	props: [
		{
			name: 'BrnDayNumber',
			type: 'number',
			def: '—',
			desc: 'A date: days from the system’s day zero. Persist it with the system that produced it — the number alone says nothing about whose epoch it counts.',
		},
		{
			name: 'BrnInstant',
			type: '{ day, time }',
			def: '—',
			desc: 'A day plus seconds into it, for values with a time. Separate from the day rather than folded into a fraction, which would lose precision and assume a 24-hour day.',
		},
		{
			name: 'periods(year)',
			type: 'BrnYearPeriod[]',
			def: '—',
			desc: 'The year as an ordered list of named stretches of days, each with a length and an intercalary flag. A length of 0 is a period that does not happen that year.',
		},
		{
			name: 'weekLength',
			type: 'number',
			def: '—',
			desc: 'How many columns the grid draws and how far one up or down arrow moves. Seven here, ten for a tenday.',
		},
		{
			name: 'toParts / fromParts',
			type: '—',
			def: '—',
			desc: 'Between a day number and { year, period, day }. Everything else is arithmetic on the number.',
		},
		{
			name: 'dayOfWeek(day)',
			type: 'number',
			def: '—',
			desc: 'On the system rather than left to a shared modulo, because where a week starts is a fact about the calendar.',
		},
		{
			name: 'fieldParts(granularity, hourCycle)',
			type: 'BrnDateFieldPart[]',
			def: '—',
			desc: 'The order of a typed date’s segments and the text between them. Gregorian answers from Intl; a calendar Intl has not heard of answers for itself.',
		},
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'An input on each element as well as an injection token, since a page may show two calendars in different systems at once.',
		},
	],
	dos: [
		'Store the system id beside the day number. 544321 is meaningless without knowing whose epoch it counts from.',
		'Put a calendar of your own outside the library, against this interface — the Realms calendar on this page is written entirely in the showcase.',
		'Use a period of length 0 for a period that does not occur in a given year, like a leap day, rather than special-casing it.',
	],
	donts: [
		'Don’t reach for Intl or Date in code meant to work for any calendar — that is what the Gregorian implementation is for, and a call outside it is a Gregorian fact leaking.',
		'Don’t assume twelve periods, seven-day weeks or 24-hour days; every one of those is a question for the system.',
		'Don’t fold a time into a fractional day. Precision goes, and a setting is free to have a twenty-hour day.',
	],
	a11y: [
		'Each day is named by the system, so a festival announces as "Midwinter, 1492 DR" rather than as the 1st of a month it does not belong to.',
		'The paging buttons say "period" rather than "month" for a calendar whose periods are not all months.',
		'Everything else is the Calendar’s own contract: one tab stop, arrow movement by day and by week, and selection separate from focus.',
	],
	notes: [
		'Breaking, as of this change: Calendar, Date Field and Date Picker take and emit day numbers rather than Date objects. `dayFromDate` and `dateFromDay` convert at the edges for Gregorian callers.',
	],
};
