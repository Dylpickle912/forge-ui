import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Date Field: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const DATE_FIELD_DOC: ComponentDoc = {
	id: 'date-field',
	title: 'Date Field',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc40vtd',
	layers: { helm: true, brain: true },
	lead: 'A date typed in place, one segment at a time: month, day and year, and optionally hours, minutes, seconds and AM/PM. The arrows move between segments and change the one you are on, digits go straight in, and the separators you would write anyway move you along. Paste a date and it is read. Custom to Forge UI — spartan has no equivalent.',
	importLine: "import { HlmDateField } from '@forge-ui';",
	brainLine: "import { BrnDateField, BrnDateSegment } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmDateField } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmDateField],
  template: \`
    <label hlmLabel id="starts-label">Starts on</label>
    <hlm-date-field [(value)]="date" aria-labelledby="starts-label" />

    <!-- down to the minute, on a 12-hour clock -->
    <hlm-date-field
      [(value)]="meeting"
      granularity="minute"
      [hourCycle]="12"
      aria-label="Meeting time"
    />
  \`,
})
export class Demo {
  protected readonly date = signal<Date | null>(null);
  protected readonly meeting = signal<Date | null>(new Date());
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-date-field formControlName="startsOn" />`,
	props: [
		{
			name: 'value',
			type: 'BrnDayNumber | BrnInstant | null',
			def: 'null',
			desc: 'The value, two-way with [(value)]. A day number for a date-only field, a { day, time } instant when it carries a time. Null until every segment is filled — a half-typed date is not a date.',
		},
		{
			name: 'granularity',
			type: "'day' | 'minute' | 'second'",
			def: "'day'",
			desc: 'How far down the field goes. Day is date-only; minute adds hours and minutes; second adds seconds.',
		},
		{
			name: 'hourCycle',
			type: '12 | 24',
			def: 'locale',
			desc: 'Which clock the hour segment uses. Twelve adds an AM/PM segment. Undefined follows the locale.',
		},
		{
			name: 'min / max',
			type: 'BrnDayNumber | BrnInstant | null',
			def: 'null',
			desc: 'Bounds. A completed value outside them is clamped in, so the field cannot hold something the form would reject.',
		},
		{
			name: 'locale',
			type: 'string | undefined',
			def: 'undefined',
			desc: 'Decides the order of the segments and the separators between them. Undefined uses the browser locale.',
		},
		{ name: 'readonly', type: 'boolean', def: 'false', desc: 'Navigable and announced, but not editable.' },
		{ name: '(changed)', type: 'output<BrnDayNumber | BrnInstant | null>', def: '—', desc: 'Emits when the value becomes complete, changes, or is cleared.' },
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Which calendar the segments belong to. It decides their order, how many periods a year has and how long each one runs.',
		},
	],
	keyboard: [
		'Left / Right — previous and next segment, following the reading direction',
		'Up / Down — change the focused segment, wrapping at its ends',
		'0-9 — type into the segment, moving on once no further digit could be valid',
		'/ - . : , space — finish this segment and move to the next, so a date can be typed the way it is written',
		'Home / End — first and last segment',
		'Backspace / Delete — clear the segment',
		'a / p — AM and PM, from anywhere in a 12-hour field',
		'Ctrl/Cmd + V — paste a date, in ISO or in the order the field shows',
	],
	dos: [
		'Name the field with aria-label or aria-labelledby — a segmented field is not a labelable element, so <label for> does nothing.',
		'Use it for dates away from today, like a birth date or an expiry, where typing beats paging a calendar.',
		'Pair it with a Calendar in a popover when both typing and browsing make sense — that is what Date Picker is.',
	],
	donts: [
		'Don’t hardcode mm/dd/yyyy in a label or placeholder; the order comes from the locale and will not always match.',
		'Don’t treat a partly filled field as a value — it reports null until every segment is in.',
		'Don’t put a separate time input next to it; raise the granularity instead, so there is one value and not two.',
		'Don’t tell people to type without separators — the ones they would write anyway are accepted and move them along.',
	],
	notes: [
		'Breaking, as of the calendar-system change: values are day numbers rather than Dates. The segment order now comes from the calendar system, which asks Intl only when the calendar is Gregorian.',
	],
	a11y: [
		'Each segment is a spinbutton with aria-valuenow, aria-valuemin, aria-valuemax and aria-valuetext, wrapped in a role="group" that carries the field’s name.',
		'One tab stop for the whole field: the arrows move between segments, matching the Calendar’s grid rather than costing seven tab presses per date.',
		'Up and down spin the focused segment and wrap; Home and End reach the ends; Backspace clears; a and p set AM and PM.',
		'An empty segment announces as "Empty" rather than reading out its placeholder text as if it were a value.',
		'Left and right follow the reading direction, so the field behaves in an RTL page the way the rest of it does.',
		'A paste that cannot be read whole is refused rather than half-applied, so the field never holds a date nobody typed.',
	],
};
