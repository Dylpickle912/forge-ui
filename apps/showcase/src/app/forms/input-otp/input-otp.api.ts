import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Input OTP: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const INPUT_OTP_DOC: ComponentDoc = {
	id: 'input-otp',
	title: 'Input OTP',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kn3g',
	layers: { helm: true, brain: true },
	lead: 'A row of boxes for a one-time code — over a single real input, not one input per character. That is what lets SMS autofill, paste and password managers work at all.',
	importLine: "import { HlmInputOtp } from '@forge-ui';",
	brainLine: "import { BrnInputOtp } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmInputOtp, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmInputOtp, HlmLabel],
  template: \`
    <label hlmLabel for="code">Verification code</label>
    <hlm-input-otp
      id="code"
      [(value)]="code"
      [length]="6"
      ariaLabel="Six-digit verification code"
      (completed)="verify($event)"
    />
  \`,
})
export class Demo {
  protected readonly code = signal('');

  protected verify(code: string): void {
    // fired once the last box fills
  }
}`,
	props: [
		{ name: 'value', type: 'string', def: "''", desc: 'The code so far, two-way with [(value)].' },
		{ name: 'length', type: 'number', def: '6', desc: 'How many boxes. Also the input’s maxlength.' },
		{
			name: 'numeric',
			type: 'boolean',
			def: 'true',
			desc: 'Digits only. Anything else typed or pasted is dropped silently rather than rejected noisily, and sets inputmode="numeric" for a number pad on mobile.',
		},
		{
			name: 'ariaLabel',
			type: 'string',
			def: "'One-time code'",
			desc: 'Names the field. The boxes are aria-hidden, so this is what gets announced.',
		},
		{
			name: '(completed)',
			type: 'output<string>',
			def: '—',
			desc: 'Fires when the last box fills — the moment a code is worth submitting.',
		},
		{ name: 'error', type: 'boolean', def: 'false', desc: 'Error borders. Picked up inside a failing hlm-form-field.' },
	],
	dos: [
		'Use (completed) to submit, so the user does not have to find a button after typing the last digit.',
		'Keep autocomplete="one-time-code" — it is what makes the OS offer the code from an SMS.',
		'Give it a specific ariaLabel; "One-time code" is a fallback, not a description.',
	],
	donts: [
		'Don’t build this from one input per box — autofill fills the first and stops, and paste has to be intercepted.',
		'Don’t hide the real input with display:none; it leaves the tab order and autofill cannot find it.',
		'Don’t validate on every keystroke; wait for completed.',
	],
	a11y: [
		'One real input, so it is a single tab stop with the label, autofill, paste and form submission all behaving normally.',
		'The boxes are aria-hidden presentation drawn from the value; the input carries the name and the value.',
		'The active box wears the focus outline, because the real input is stretched across the whole row and its own outline would enclose everything.',
		'Editing is entirely the browser’s: selection, backspace and paste are not reimplemented.',
	],
};
