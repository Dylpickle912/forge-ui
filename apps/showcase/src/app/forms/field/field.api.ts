import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Field: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const FIELD_DOC: ComponentDoc = {
	id: 'field',
	title: 'Field',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kmzc',
	layers: { helm: true, brain: false },
	lead: 'The layout primitive under a control: label, control, description and message in one consistent rhythm. Layout only — it does not read your form state, so reach for Form Field when you want the validation wiring done for you.',
	importLine: "import { HlmField, HlmFieldDescription, HlmFieldError } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmField, HlmFieldDescription, HlmFieldError,
  HlmInput, HlmLabel,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmField, HlmFieldDescription, HlmFieldError, HlmInput, HlmLabel],
  template: \`
    <hlm-field>
      <label hlmLabel for="slug">Workspace slug</label>
      <input hlmInput id="slug" aria-describedby="slug-help" />
      <p hlmFieldDescription id="slug-help">Lowercase letters and dashes only.</p>
    </hlm-field>

    <!-- control first, text after: checkboxes and switches -->
    <hlm-field orientation="inline">
      <input type="checkbox" id="emails" />
      <div>
        <label hlmLabel for="emails">Product emails</label>
        <p hlmFieldDescription>At most one a month.</p>
      </div>
    </hlm-field>

    <!-- only render the message when there is one to give -->
    <hlm-field>
      <label hlmLabel for="name" color="error">Name</label>
      <input hlmInput id="name" [error]="true" aria-describedby="name-error" />
      <p hlmFieldError id="name-error">Name is required.</p>
    </hlm-field>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal' | 'inline'",
			def: "'vertical'",
			desc: 'vertical stacks label over control; horizontal puts the control at the far end of the row; inline leads with the control, for checkboxes and switches.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
		{
			name: 'hlmFieldDescription',
			type: 'directive',
			def: '—',
			desc: 'Helper text under the control, in the subtle text token.',
		},
		{
			name: 'hlmFieldError',
			type: 'directive',
			def: '—',
			desc: 'The validation message, in the error token. Carries role="alert".',
		},
	],
	dos: [
		'Give the description an id and point the control at it with aria-describedby.',
		'Use orientation="inline" for checkboxes and switches so the control leads.',
		'Render the error element only when there is an error to report.',
	],
	donts: [
		"Don't add your own margins between the parts — that is the whole job of this component.",
		"Don't keep an empty error element in the DOM; an alert region that is always there announces nothing when it fills.",
		"Don't use it to lay out a whole form — it wraps one control.",
	],
	a11y: [
		'hlmFieldError carries role="alert", so a message appearing after the user has moved on is announced without stealing focus.',
		'The description is only announced with the control if you wire aria-describedby to it — the component cannot do that for you.',
		'Both text styles keep at least 4.5:1 against the surface behind them.',
	],
};
