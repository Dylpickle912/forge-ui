import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Checkbox: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const CHECKBOX_DOC: ComponentDoc = {
	id: 'checkbox',
	title: 'Checkbox',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kmpt',
	layers: { helm: true, brain: true },
	lead: 'A tri-state box: checked, unchecked and indeterminate for the parent of a partly-checked set. Built on a button with role="checkbox" rather than a native input, so the mark can be styled and indeterminate can be set declaratively.',
	importLine: "import { HlmCheckbox } from '@forge-ui';",
	brainLine: "import { BrnCheckbox } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmCheckbox, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmCheckbox, HlmLabel],
  template: \`
    <hlm-checkbox id="terms" [(checked)]="accepted" />
    <label hlmLabel for="terms">I accept the terms</label>

    <!-- the parent of a partly-checked set -->
    <hlm-checkbox [checked]="'indeterminate'" />

    <hlm-checkbox disabled [checked]="true" />
  \`,
})
export class Demo {
  protected readonly accepted = signal(false);
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-checkbox formControlName="accepted" />`,
	props: [
		{
			name: 'checked',
			type: "boolean | 'indeterminate'",
			def: 'false',
			desc: 'Two-way with [(checked)]. Toggling out of indeterminate lands on checked — indeterminate is a starting state, never a destination.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: '16px default, 14px sm, 20px lg.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour. Picked up automatically inside a failing hlm-form-field.',
		},
		{ name: 'disabled', type: 'boolean', def: 'false', desc: 'Blocks toggling and renders the disabled tokens.' },
		{ name: 'required', type: 'boolean', def: 'false', desc: 'Sets aria-required on the control.' },
		{ name: '(changed)', type: 'output<BrnCheckboxState>', def: '—', desc: 'Emits the new state on every toggle.' },
	],
	dos: [
		'Give every checkbox a label bound with for, so the text is a hit target too.',
		'Use indeterminate only on a control that summarises others.',
		'Use a checkbox when the change needs saving, and a switch when it applies immediately.',
	],
	donts: [
		"Don't use a single checkbox where two mutually exclusive options are meant — use a radio group.",
		"Don't let a user toggle into indeterminate; nothing they can do should produce it.",
		"Don't nest interactive content inside the label.",
	],
	a11y: [
		'role="checkbox" with aria-checked true, false or mixed — mixed is the ARIA spelling of indeterminate.',
		'Space toggles it and the page does not scroll. Enter is left alone on purpose, so it still submits the surrounding form.',
		'Not being a native input, the control puts back what one would have given: tabindex (-1 while disabled), the Space handler, and the click forwarding from a label[for] pointing at its id.',
		'The tick is inline SVG marked aria-hidden, so the state comes from aria-checked rather than from a glyph.',
	],
};
