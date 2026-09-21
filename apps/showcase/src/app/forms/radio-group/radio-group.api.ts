import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Radio Group: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const RADIO_GROUP_DOC: ComponentDoc = {
	id: 'radio-group',
	title: 'Radio Group',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0knb9',
	layers: { helm: true, brain: true },
	lead: 'Mutually exclusive options. The group is one tab stop, not one per option: Tab moves past the whole set and the arrow keys move within it, selecting as they go, which is how native radios behave.',
	importLine: "import { HlmRadio, HlmRadioGroup } from '@forge-ui';",
	brainLine: "import { BrnRadio, BrnRadioGroup } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmLabel, HlmRadio, HlmRadioGroup } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmRadioGroup, HlmRadio, HlmLabel],
  template: \`
    <h3 id="plan-label">Plan</h3>
    <hlm-radio-group [(value)]="plan" aria-labelledby="plan-label">
      <div class="flex items-center gap-2.5">
        <hlm-radio id="free" value="free" />
        <label hlmLabel for="free">Free</label>
      </div>
      <div class="flex items-center gap-2.5">
        <hlm-radio id="pro" value="pro" />
        <label hlmLabel for="pro">Pro</label>
      </div>
      <div class="flex items-center gap-2.5">
        <hlm-radio id="ent" value="enterprise" disabled />
        <label hlmLabel for="ent" disabled>Enterprise</label>
      </div>
    </hlm-radio-group>
  \`,
})
export class Demo {
  protected readonly plan = signal('free');
}

// or bind it to a form — the headless layer is a ControlValueAccessor
// <hlm-radio-group formControlName="plan">`,
	props: [
		{
			name: 'value',
			type: 'unknown',
			def: 'null',
			desc: 'The selected option, two-way with [(value)]. Compared with Object.is, so objects match by identity.',
		},
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal'",
			def: "'vertical'",
			desc: 'Layout only — the arrow keys work on both axes either way.',
		},
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'On the group it disables every option; on an option it disables just that one.',
		},
		{ name: 'required', type: 'boolean', def: 'false', desc: 'Sets aria-required on the group.' },
		{ name: '(changed)', type: 'output<unknown>', def: '—', desc: 'Emits the new value on every change.' },
		{
			name: 'value (hlm-radio)',
			type: 'unknown',
			def: 'null',
			desc: "The option's value. Selecting it sets the group to this.",
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'Set on each option: 16px default, 14px sm, 20px lg.',
		},
	],
	dos: [
		'Name the group with aria-labelledby pointing at its heading — the options only name themselves.',
		'Give every option a label bound with for, so the text is a hit target too.',
		'Preselect the safe default rather than leaving the group empty.',
	],
	donts: [
		"Don't use a radio group for two independent settings — that is two checkboxes.",
		"Don't offer a single radio; there is no way to unselect one.",
		"Don't put more than a handful of options in a group — use a select.",
	],
	a11y: [
		'role="radiogroup" around options with role="radio" and aria-checked.',
		'Roving tabindex: exactly one option is in the tab order — the selected one, or the first enabled one when nothing is selected, so an untouched group is still reachable.',
		'Arrow keys move and select, wrapping at both ends and skipping disabled options; Home and End jump to the first and last.',
		'Not being native inputs, the options put back tabindex, Space to select, and click forwarding from a label[for].',
	],
};
