import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Switch: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SWITCH_DOC: ComponentDoc = {
	id: 'switch',
	title: 'Switch',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kntp',
	layers: { helm: true, brain: true },
	lead: 'An on/off control that applies the moment it is flipped. Announced as on or off rather than checked, which is the whole difference from a checkbox — use a checkbox for a value the user still has to save.',
	importLine: "import { HlmSwitch } from '@forge-ui';",
	brainLine: "import { BrnSwitch } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmLabel, HlmSwitch } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmSwitch, HlmLabel],
  template: \`
    <hlm-switch id="notify" [(checked)]="notify" />
    <label hlmLabel for="notify">Email notifications</label>

    <hlm-switch size="sm" [checked]="true" />
    <hlm-switch size="lg" [checked]="true" />
    <hlm-switch disabled [checked]="true" />
  \`,
})
export class Demo {
  protected readonly notify = signal(true);
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-switch formControlName="notify" />`,
	props: [
		{ name: 'checked', type: 'boolean', def: 'false', desc: 'Two-way with [(checked)].' },
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'Track 36×20, 28×16 and 44×24px. The knob is sized off the track so all three stay proportional.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border and focus colour. Picked up automatically inside a failing hlm-form-field.',
		},
		{ name: 'disabled', type: 'boolean', def: 'false', desc: 'Blocks flipping and renders the disabled tokens.' },
		{ name: 'required', type: 'boolean', def: 'false', desc: 'Sets aria-required on the control.' },
		{ name: '(changed)', type: 'output<boolean>', def: '—', desc: 'Emits the new state on every flip.' },
	],
	dos: [
		'Use a switch only where the change takes effect immediately.',
		'Label it with the thing being switched, not with on or off — the control already says which.',
		'Give it a label bound with for, so the text is a hit target too.',
	],
	donts: [
		"Don't put a switch in a form that needs saving — that is a checkbox.",
		"Don't pair a switch with a Save button; the two promise opposite things.",
		"Don't use one to pick between two named options — that is a radio group or a toggle group.",
	],
	a11y: [
		'role="switch" with aria-checked, so it is announced as on or off rather than checked.',
		'Space toggles it and the page does not scroll. Enter is left alone so it still submits the surrounding form.',
		'Not being a native input, it puts back tabindex (-1 while disabled), the Space handler and the click forwarding from a label[for].',
		'The knob moves with a transform, so prefers-reduced-motion users still get the state change — only the travel is animated.',
	],
};
