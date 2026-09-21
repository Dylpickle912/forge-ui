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
	lead: 'A Calendar behind an input-shaped trigger, in a Popover. Assembled for you rather than left as three pieces to wire, because a date picker is always the same three pieces wired the same way.',
	importLine: "import { HlmDatePicker } from '@forge-ui';",
	brainLine: "import { BrnDatePicker } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmDatePicker, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmDatePicker, HlmLabel],
  template: \`
    <label hlmLabel for="starts">Starts on</label>
    <hlm-date-picker id="starts" [(value)]="date" />

    <!-- bounded, weekends out, and a fuller display format -->
    <hlm-date-picker
      [(value)]="booking"
      [min]="today"
      [max]="inSixMonths"
      [dateDisabled]="isWeekend"
      [displayFormat]="{ weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }"
      placeholder="Choose a day"
    />
  \`,
})
export class Demo {
  protected readonly date = signal<Date | null>(null);
  protected readonly booking = signal<Date | null>(null);

  protected readonly today = new Date();
  protected readonly inSixMonths = new Date(
    this.today.getFullYear(), this.today.getMonth() + 6, this.today.getDate(),
  );

  protected readonly isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-date-picker formControlName="startsOn" />`,
	props: [
		{ name: 'value', type: 'Date | null', def: 'null', desc: 'The chosen day, two-way with [(value)].' },
		{
			name: 'placeholder',
			type: 'string',
			def: "'Pick a date'",
			desc: 'Shown on the trigger while nothing is chosen, and used as the control’s accessible name.',
		},
		{
			name: 'displayFormat',
			type: 'Intl.DateTimeFormatOptions',
			def: "{ day: 'numeric', month: 'short', year: 'numeric' }",
			desc: "Formats the trigger's text. The default reads as a date rather than a timestamp.",
		},
		{
			name: 'min / max / dateDisabled / weekStartsOn / locale',
			type: '—',
			def: '—',
			desc: 'Passed straight through to the Calendar inside.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'Shares the Select trigger sizes, so a date field and a select line up in one form.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour. Picked up automatically inside a failing hlm-form-field.',
		},
		{ name: '(changed)', type: 'output<Date | null>', def: '—', desc: 'Emits the newly chosen day.' },
	],
	dos: [
		'Pair it with a Label, as you would any other form control.',
		'Set min and max when the range is bounded — the calendar disables its paging buttons at the edges.',
		'Use a fuller displayFormat when the weekday matters to the decision, like booking.',
	],
	donts: [
		"Don't use it for a date far from today, like a birth date — typed entry beats paging through years.",
		"Don't put the calendar inline behind a trigger the user must open on every visit; use Calendar directly if it is always needed.",
		"Don't rely on the trigger's caret to name the control — give it a placeholder, which also becomes its label.",
	],
	a11y: [
		'The trigger carries an aria-label combining the placeholder with the current value, so the control announces both what it is and what is chosen.',
		'Everything inside is the Calendar: one tab stop, arrow-key movement, and selection separate from focus.',
		'Choosing a day closes the overlay and returns focus to the trigger, inherited from the Popover.',
		'The trigger is styled from the Select trigger variants, so its focus outline matches every other control in the form.',
	],
};
