import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Input: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const INPUT_DOC: ComponentDoc = {
	id: 'input',
	title: 'Input',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kn27',
	layers: { helm: true, brain: false },
	lead: 'A directive, not a component — apply hlmInput to a native <input> so Angular forms, validation and browser autofill keep working untouched. Set error, or let it read aria-invalid, to pick up the error border and focus colour.',
	importLine: "import { HlmInput } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmInput, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmInput, HlmLabel],
  template: \`
    <label hlmLabel for="email">Email</label>
    <input hlmInput id="email" type="email" placeholder="you@example.com" />

    <input hlmInput size="sm" placeholder="Compact" />
    <input hlmInput size="lg" placeholder="Roomy" />

    <input hlmInput [error]="true" value="not-an-email" />
    <input hlmInput disabled value="Locked" />
    <input hlmInput readonly value="Read only" />
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: '32px default, 24px sm, 40px lg — matching the Button sizes so they line up in a row.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Renders the error border and switches the focus outline to the error colour. Also sets aria-invalid.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'The native attribute. Renders the disabled background and text tokens and blocks the pointer.',
		},
		{
			name: 'readonly',
			type: 'boolean',
			def: 'false',
			desc: 'The native attribute. Keeps the value selectable and focusable but renders on the subtle surface.',
		},
	],
	dos: [
		'Give every input a visible label rather than relying on the placeholder.',
		'Use size to match the inputs to the buttons sitting beside them.',
		'Drive error from your form state so the border and the message appear together.',
	],
	donts: [
		"Don't set a fixed height with a utility class — use size.",
		"Don't use readonly where you mean disabled; readonly values still submit.",
		"Don't put the only error explanation in the border colour — pair it with text.",
	],
	a11y: [
		'error sets aria-invalid, so assistive tech announces the control as invalid, not just the border.',
		'The focus outline is 2px offset by 2px in the primary colour, or the error colour when invalid.',
		'Disabled and read-only states keep a contrast ratio of at least 4.5:1 against their surface.',
	],
};
