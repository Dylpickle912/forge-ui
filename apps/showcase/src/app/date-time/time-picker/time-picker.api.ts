import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Time Picker: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TIME_PICKER_DOC: ComponentDoc = {
	id: 'time-picker',
	title: 'Time Picker',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc0kp4z',
	layers: { helm: true, brain: true },
	lead: 'A time you can type or pick: a segmented field with a clock button offering the times most people mean. Hours, minutes and optional seconds, in 12- or 24-hour form. The value is seconds into the day, and how long a day runs comes from the calendar system — so a twenty-hour day works without a special case.',
	importLine: "import { HlmTimePicker, HlmTimeField } from '@forge-ui';",
	brainLine: "import { BrnTimePicker, BrnTimeField } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmTimePicker } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmTimePicker],
  template: \`
    <label hlmLabel id="starts-label">Starts at</label>
    <hlm-time-picker labelledBy="starts-label" [(value)]="time" />

    <!-- bounded, every hour, with the lunch hour greyed out -->
    <hlm-time-picker
      [(value)]="slot"
      [min]="nine"
      [max]="fivePm"
      [step]="60"
      [timeDisabled]="isLunch"
      label="Appointment"
    />
  \`,
})
export class Demo {
  /** Seconds into the day: 09:30 is nine and a half hours of them. */
  protected readonly time = signal<number | null>(9 * 3600 + 30 * 60);
  protected readonly slot = signal<number | null>(null);

  protected readonly nine = 9 * 3600;
  protected readonly fivePm = 17 * 3600;

  protected readonly isLunch = (t: number) => t >= 13 * 3600 && t < 14 * 3600;
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-time-picker formControlName="startsAt" />`,
	props: [
		{
			name: 'value',
			type: 'number | null',
			def: 'null',
			desc: 'Seconds into the day, two-way with [(value)]. A duration between two times is then a subtraction. Null until every segment is filled.',
		},
		{
			name: 'step',
			type: 'number',
			def: '30',
			desc: 'How far apart the offered times are, in minutes. The list walks from the start of the day, so the times land on the half hours even when the range starts at 09:20.',
		},
		{
			name: 'granularity',
			type: "'minute' | 'second'",
			def: "'minute'",
			desc: 'Whether the field carries seconds.',
		},
		{
			name: 'hourCycle',
			type: '12 | 24',
			def: 'locale',
			desc: 'Which clock the hour segment uses. Twelve adds an AM/PM segment.',
		},
		{
			name: 'min / max',
			type: 'number | null',
			def: 'null',
			desc: 'Bounds, in seconds. Times outside them are left off the list entirely, and a typed time is clamped in when focus leaves.',
		},
		{
			name: 'timeDisabled',
			type: '(time: number) => boolean',
			def: 'null',
			desc: 'Called per offered time; return true to grey one out. For a slot that exists but is taken — use min and max for times that are simply out of range.',
		},
		{
			name: 'labelledBy',
			type: 'string',
			def: '—',
			desc: 'The id of the visible label naming the field. Use this rather than <label for>, which cannot name a segmented field.',
		},
		{ name: 'label', type: 'string', def: "'Time'", desc: 'The accessible name, when there is no visible label to point at.' },
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Where the hour, minute and second ranges come from. A day is not twenty-four hours everywhere.',
		},
		{ name: '(changed)', type: 'output<number | null>', def: '—', desc: 'Emits the new time, whether typed or picked.' },
	],
	keyboard: [
		'Left / Right — previous and next segment, following the reading direction',
		'Up / Down — change the focused segment, wrapping at its ends',
		'0-9 — type into the segment, moving on once no further digit could be valid',
		': and space — finish this segment and move to the next',
		'Home / End — first and last segment',
		'Backspace / Delete — clear the segment',
		'a / p — AM and PM in a 12-hour field',
		'Escape — close the list, focus back on the button',
	],
	dos: [
		'Set a step that matches how the time is actually chosen — 15 for a calendar, 60 for an appointment book.',
		'Use timeDisabled for a slot that exists but is taken, and min/max for times that are out of range altogether.',
		'Name it with labelledBy pointing at a visible label, as you would any other form control.',
	],
	donts: [
		'Don’t rely on the list alone — the moment someone needs 16:37 a list-only control has nothing to offer, which is why the field is there.',
		'Don’t use <label for> — a segmented field is not a labelable element, so the click and the name both go nowhere.',
		'Don’t store the time as a formatted string; seconds sort and subtract, and "4:35 PM" does neither.',
	],
	a11y: [
		'The field is a role="group" of spinbuttons, each with aria-valuenow, aria-valuemin, aria-valuemax and aria-valuetext — the same segment implementation as the Date Field, so the two behave identically.',
		'The list is a role="listbox" of options, with the current time marked aria-selected and scrolled to when it opens, so the value is not the hardest entry to find.',
		'The clock button is a popover trigger with aria-haspopup and aria-expanded, and an accessible name of its own since its glyph has none.',
		'One tab stop for the field and one for the button: the arrows move between segments rather than Tab.',
	],
};
