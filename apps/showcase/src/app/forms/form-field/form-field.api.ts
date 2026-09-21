import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Form Field: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const FORM_FIELD_DOC: ComponentDoc = {
	id: 'form-field',
	title: 'Form Field',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kmzw',
	layers: { helm: true, brain: true },
	lead: 'Field, wired to the Angular control inside it. Derives aria-describedby and aria-invalid from the form state and turns the failed validator into a sentence, so none of that has to be repeated per field.',
	importLine: "import { HlmFormField } from '@forge-ui';",
	brainLine: "import { provideBrnFormFieldErrors } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmFormField, HlmInput, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [ReactiveFormsModule, HlmFormField, HlmInput, HlmLabel],
  template: \`
    <form [formGroup]="form">
      <hlm-form-field description="We only use this for sign-in.">
        <label hlmLabel for="email">Email</label>
        <input hlmInput id="email" formControlName="email" />
      </hlm-form-field>

      <!-- wording for this field only -->
      <hlm-form-field [errorMessages]="{ minlength: 'Pick a longer name.' }">
        <label hlmLabel for="name">Display name</label>
        <input hlmInput id="name" formControlName="name" />
      </hlm-form-field>
    </form>
  \`,
})
export class Demo {
  protected readonly form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
  });
}

// or set the wording once for the whole app
// providers: [provideBrnFormFieldErrors({ required: 'We need this one.' })]`,
	props: [
		{
			name: 'description',
			type: 'string',
			def: "''",
			desc: 'Helper text shown while the control is valid. It shares the element the error uses, so aria-describedby stays pointed at one id.',
		},
		{
			name: 'errorMessages',
			type: 'BrnErrorMessages',
			def: '{}',
			desc: 'Wording for this field only, merged over the injected defaults. Values are a string or a function of the validator payload.',
		},
		{
			name: 'eager',
			type: 'boolean',
			def: 'false',
			desc: 'Show the message as soon as the value fails, instead of waiting for touched or dirty.',
		},
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal' | 'inline'",
			def: "'vertical'",
			desc: 'Passed through to the Field underneath.',
		},
		{
			name: 'provideBrnFormFieldErrors()',
			type: '(messages) => Provider',
			def: '—',
			desc: 'Set the default wording for an app or a subtree. Merged over DEFAULT_ERROR_MESSAGES.',
		},
	],
	dos: [
		'Let the field own aria-describedby and aria-invalid instead of writing them per control.',
		'Set the wording once with provideBrnFormFieldErrors, and override per field only where it reads oddly.',
		'Use eager for a field the user has already submitted once.',
	],
	donts: [
		"Don't also set aria-invalid on the control — the field manages it and will fight you.",
		"Don't reach for this when there is no Angular control; plain Field is the one you want.",
		"Don't list every failed validator at once; one problem to fix reads as one problem.",
	],
	a11y: [
		'The message carries role="alert" only while it is an error, so helper text does not interrupt the user.',
		'aria-describedby points at a single id whose content swaps between description and error, so the control never describes a stale element.',
		'aria-invalid is added and removed with the failure, so the control is announced as invalid rather than only outlined.',
	],
};
