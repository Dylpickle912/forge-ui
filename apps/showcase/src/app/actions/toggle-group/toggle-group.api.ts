import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Toggle Group: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TOGGLE_GROUP_DOC: ComponentDoc = {
	id: 'toggle-group',
	title: 'Toggle Group',
	status: 'new',
	category: 'Actions',
	ticket: '86bc0kpc5',
	layers: { helm: true, brain: true },
	lead: 'A set of toggles sharing one value — single-select like a radio group, or multi-select like checkboxes. It stays a group of buttons reporting aria-pressed, so it behaves like a toolbar rather than a form control.',
	importLine: "import { HlmToggleGroup, HlmToggleGroupItem } from '@forge-ui';",
	brainLine: "import { BrnToggleGroup } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmToggleGroup, HlmToggleGroupItem } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmToggleGroup, HlmToggleGroupItem],
  template: \`
    <!-- one of many, welded into a segmented control -->
    <div hlmToggleGroup appearance="joined" [(value)]="align" aria-label="Text alignment">
      <button hlmToggleGroupItem value="left">Left</button>
      <button hlmToggleGroupItem value="center">Center</button>
      <button hlmToggleGroupItem value="right">Right</button>
    </div>

    <!-- many of many -->
    <div hlmToggleGroup type="multiple" [(value)]="marks" aria-label="Text style">
      <button hlmToggleGroupItem value="bold"><b>B</b></button>
      <button hlmToggleGroupItem value="italic"><i>I</i></button>
    </div>
  \`,
})
export class Demo {
  protected readonly align = signal('left');
  protected readonly marks = signal(['bold']);
}`,
	props: [
		{
			name: 'type',
			type: "'single' | 'multiple'",
			def: "'single'",
			desc: 'single holds one value or null; multiple holds an array.',
		},
		{
			name: 'value',
			type: 'unknown | unknown[]',
			def: 'null',
			desc: 'Two-way with [(value)]. An array in multiple mode. Compared with Object.is.',
		},
		{
			name: 'appearance',
			type: "'loose' | 'joined'",
			def: "'loose'",
			desc: 'loose leaves a gap between buttons; joined collapses the shared borders into one segmented control.',
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			def: "'horizontal'",
			desc: 'Layout, and which edge the joined borders sit on.',
		},
		{ name: 'disabled', type: 'boolean', def: 'false', desc: 'On the group it disables every item.' },
		{
			name: 'size (item)',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: 'Set per item; the same scale as Toggle and Button.',
		},
		{ name: '(changed)', type: 'output<unknown>', def: '—', desc: 'Emits the new value on every change.' },
	],
	dos: [
		'Name the group with aria-label or aria-labelledby — the buttons only name themselves.',
		'Use joined when the options are one setting, and loose when they are independent.',
		'Keep the options to a handful; past that a select reads better.',
	],
	donts: [
		"Don't use a toggle group where the choice must always have an answer — pressing the pressed item clears it.",
		"Don't mix sizes within one group.",
		"Don't reach for this to pick a value in a form; a radio group carries the right semantics.",
	],
	a11y: [
		'role="group" with buttons reporting aria-pressed. It stays a group of buttons rather than becoming radios, which would promise a form control it is not.',
		'One tab stop for the whole set, with arrows moving between items and Home and End jumping to the ends.',
		'Moving focus does not select, unlike a radio group — in multiple mode that would make the control impossible to drive from a keyboard.',
		'Items are real buttons, so Space, Enter and disabled come from the element.',
	],
};
