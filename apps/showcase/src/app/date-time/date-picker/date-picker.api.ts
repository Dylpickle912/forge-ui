import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Date Picker: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const DATE_PICKER_DOC: ComponentDoc = {
	id: 'date-picker',
	title: 'Date Picker',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc0kmvw',
	layers: { helm: true, brain: true },
	lead: 'A date you can type or pick: a segmented Date Field with a calendar button welded to the end of it, opening a Calendar in a Popover. Assembled for you rather than left as four pieces to wire, because a date picker is always the same pieces wired the same way.',
	importLine: "import { HlmDatePicker } from '@forge-ui';",
	brainLine: "import { BrnDatePicker } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmDatePicker, HlmLabel],
  template: \`
    <!-- labelledBy, not <label for>: a segmented field is not a labelable element -->
    <label hlmLabel id="starts-label">Starts on</label>
    <hlm-date-picker labelledBy="starts-label" [(value)]="date" />

    <!-- bounded, weekends out -->
    <hlm-date-picker
      [(value)]="booking"
      [min]="today"
      [max]="inSixMonths"
      [dateDisabled]="isWeekend"
      label="Booking date"
    />

    <!-- with time, on a 12-hour clock -->
    <hlm-date-picker
      [(value)]="meeting"
      granularity="minute"
      [hourCycle]="12"
      label="Meeting"
    />
  \`,
})
export class Demo {
  protected readonly date = signal<Date | null>(null);
  protected readonly booking = signal<Date | null>(null);
  protected readonly meeting = signal<Date | null>(null);

  protected readonly today = new Date();
  protected readonly inSixMonths = new Date(
    this.today.getFullYear(), this.today.getMonth() + 6, this.today.getDate(),
  );

  protected readonly isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-date-picker formControlName="startsOn" />`,
	props: [
		{ name: 'value', type: 'BrnDayNumber | BrnInstant | null', def: 'null', desc: 'The value, two-way with [(value)]. A day number, or a { day, time } instant when it carries a time. Null until every segment is filled.' },
		{
			name: 'granularity',
			type: "'day' | 'minute' | 'second'",
			def: "'day'",
			desc: 'How far down the typed field goes. Above day, picking in the calendar keeps the time already set.',
		},
		{
			name: 'hourCycle',
			type: '12 | 24',
			def: 'locale',
			desc: 'Which clock the hour segment uses. Twelve adds an AM/PM segment.',
		},
		{
			name: 'labelledBy',
			type: 'string',
			def: '—',
			desc: 'The id of the visible label naming the field. Use this rather than <label for>, which cannot name a segmented field.',
		},
		{ name: 'label', type: 'string', def: "'Date'", desc: 'The accessible name, when there is no visible label to point at.' },
		{ name: 'openLabel', type: 'string', def: "'Open calendar'", desc: 'The calendar button’s accessible name.' },
		{
			name: 'min / max / dateDisabled / weekStartsOn / locale',
			type: '—',
			def: '—',
			desc: 'Passed through to the Calendar and, where they apply, to the field.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'The Input Group sizes, so the picker lines up with the other controls in a form.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour. Picked up automatically inside a failing hlm-form-field.',
		},
		{ name: '(changed)', type: 'output<BrnDayNumber | BrnInstant | null>', def: '—', desc: 'Emits the new value, whether typed or picked.' },
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Passed to both halves, so the field and the calendar agree on what a date is.',
		},
	],
	dos: [
		'Name it with labelledBy pointing at a visible label, as you would any other form control.',
		'Set min and max when the range is bounded — the calendar disables its paging buttons at the edges, and a typed date is clamped in.',
		'Raise granularity when you need a time as well, instead of putting a separate time input beside it.',
	],
	donts: [
		'Don’t use <label for> — a segmented field is not a labelable element, so the click and the name both go nowhere.',
		'Don’t hardcode mm/dd/yyyy in the surrounding copy; the segment order comes from the locale.',
		'Don’t treat a partly typed field as a value — it stays null until every segment is filled.',
	],
	a11y: [
		'The field is a role="group" of spinbuttons, each with aria-valuenow, aria-valuemin, aria-valuemax and aria-valuetext, named by labelledBy or label.',
		'One tab stop for the field and one for the calendar button: the arrows move between segments rather than Tab.',
		'The calendar button is a popover trigger with aria-haspopup and aria-expanded, and an accessible name of its own since its glyph has none.',
		'Choosing a day closes the overlay and returns focus to the button; everything inside the overlay is the Calendar, with its own one-tab-stop grid.',
		'The group wears the focus outline for whichever segment is focused, so the whole field reads as one control.',
	],
	notes: [
		'Breaking, as of this change: `<hlm-date-picker />` renders a typed field rather than a text-only button, and the `placeholder` input is gone — use `label` or `labelledBy`. The pieces (Date Field, Popover, Calendar) stay exported for anyone who wants to compose the old shape by hand.',
		'Breaking, as of the calendar-system change: the value is a day number, or a { day, time } instant when granularity goes past the day. `displayFormat` is gone — formatting belongs to the calendar system, which is the only thing that knows what to call a day outside any month.',
	],
};
