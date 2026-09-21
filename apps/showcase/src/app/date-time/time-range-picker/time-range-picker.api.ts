import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Time Range Picker: everything `<docs-page>` renders below the live
 * examples — the lead, the usage snippet, the props table, the do/don't cards and the a11y
 * notes.
 */

export const TIME_RANGE_PICKER_DOC: ComponentDoc = {
	id: 'time-range-picker',
	title: 'Time Range Picker',
	status: 'new',
	category: 'Date & time',
	ticket: '86bc0kp6k',
	layers: { helm: true, brain: true },
	lead: 'A start and an end time in one control: two typed time fields in a single input group, with a list for whichever end is being filled. Choosing the end shows how long each option makes the range, because "two hours" is what is actually being chosen. Custom to Forge UI.',
	importLine: "import { HlmTimeRangePicker } from '@forge-ui';",
	brainLine: "import { BrnRange } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmTimeRangePicker } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmTimeRangePicker],
  template: \`
    <hlm-time-range-picker [(start)]="start" [(end)]="end" />

    <!-- office hours, on the hour -->
    <hlm-time-range-picker
      [(start)]="from"
      [(end)]="to"
      [min]="nine"
      [max]="fivePm"
      [step]="60"
    />
  \`,
})
export class Demo {
  /** Seconds into the day, so the length of the range is end − start. */
  protected readonly start = signal<number | null>(19 * 3600);
  protected readonly end = signal<number | null>(23 * 3600);
  protected readonly from = signal<number | null>(null);
  protected readonly to = signal<number | null>(null);

  protected readonly nine = 9 * 3600;
  protected readonly fivePm = 17 * 3600;
}`,
	props: [
		{ name: 'start / end', type: 'number | null', def: 'null', desc: 'The two ends, as seconds into the day, both two-way. The length of the range is end − start.' },
		{ name: 'step', type: 'number', def: '30', desc: 'How far apart the offered times are, in minutes.' },
		{ name: 'granularity', type: "'minute' | 'second'", def: "'minute'", desc: 'Whether the fields carry seconds.' },
		{ name: 'hourCycle', type: '12 | 24', def: 'locale', desc: 'Which clock the hour segments use.' },
		{ name: 'min / max', type: 'number | null', def: 'null', desc: 'Bounds on both ends, in seconds.' },
		{
			name: 'valueDisabled',
			type: '(time: number) => boolean',
			def: 'null',
			desc: 'Called per offered time; return true to refuse it as either end.',
		},
		{
			name: 'calendarSystem',
			type: 'BrnCalendarSystem',
			def: 'Gregorian',
			desc: 'Where the hour, minute and second ranges come from — and the hours and minutes the durations are counted in.',
		},
		{ name: 'startLabel / endLabel', type: 'string', def: "'Start time' / 'End time'", desc: 'The accessible name of each field.' },
		{ name: '(changed)', type: 'output<{ start, end }>', def: '—', desc: 'Emits both ends whenever either moves.' },
	],
	keyboard: [
		'Tab — start field, end field, clock button',
		'Left / Right — between the segments of the focused field',
		'Up / Down — change the focused segment, wrapping at its ends',
		'0-9 — type into the segment',
		'a / p — AM and PM in a 12-hour field',
		'Escape — close the list, focus back on the button',
	],
	dos: [
		'Use it for a span within one day — shop hours, a session slot — where there is no date to hang on.',
		'Set a step that matches how the time is chosen: 15 for a calendar, 60 for a booking.',
		'Read the length as end − start; both ends are plain seconds.',
	],
	donts: [
		'Don’t use it for a span that crosses midnight — that is two dates, so it is a Date Range Picker with time.',
		'Don’t wire up two separate Time Pickers; the ordering rule then lives with the caller.',
		'Don’t make the user work out the duration — the end list carries it.',
	],
	a11y: [
		'The two fields are separate groups of spinbuttons, named "Start time" and "End time", so focus is always identifiable.',
		'The list is a role="listbox" whose accessible name follows the end being filled, and it opens scrolled to the current value.',
		'Choosing a start leaves the list open on the end, since that is the next thing to do; choosing an end closes it.',
		'The clock button is a popover trigger with aria-haspopup and aria-expanded, and a name of its own.',
	],
};
