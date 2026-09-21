import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Button Group: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const BUTTON_GROUP_DOC: ComponentDoc = {
	id: 'button-group',
	title: 'Button Group',
	status: 'new',
	category: 'Actions',
	ticket: '86bc0kmm9',
	layers: { helm: true, brain: false },
	lead: 'Joins adjacent buttons into one segmented control. Purely presentational — the buttons stay ordinary buttons, each its own tab stop, which is what separates this from Toggle Group.',
	importLine: "import { HlmButtonGroup } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmButtonGroup } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButtonGroup, HlmButton],
  template: \`
    <div hlmButtonGroup role="group" aria-label="Record actions">
      <button hlmButton appearance="outline">Edit</button>
      <button hlmButton appearance="outline">Duplicate</button>
      <button hlmButton appearance="outline">Archive</button>
    </div>

    <!-- buttons that only sit together, without the shared edges -->
    <div hlmButtonGroup appearance="loose">
      <button hlmButton appearance="outline">Cancel</button>
      <button hlmButton color="primary">Save</button>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'joined' | 'loose'",
			def: "'joined'",
			desc: 'joined collapses the shared borders into one line and rounds only the outer corners; loose just spaces them.',
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			def: "'horizontal'",
			desc: 'Which axis the run follows, and therefore which edges are shared.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Give the group role="group" and a label when the run needs a collective name.',
		'Keep every button in a joined group the same appearance and size.',
		'Use it for related but separate actions — Edit, Duplicate, Archive.',
	],
	donts: [
		"Don't use it to pick one of several options; that is a Toggle Group, which holds a value.",
		"Don't mix a flat primary button into a joined run of outline buttons — the seams stop reading as one control.",
		"Don't put more buttons in than fit without wrapping; a joined group that wraps loses its shape.",
	],
	a11y: [
		'Every button keeps its own tab stop, because they are separate actions rather than one control with a value.',
		'The group has no role of its own by default — add role="group" with a label when the set needs naming, and leave it off when the buttons speak for themselves.',
		'A hovered or focused button is lifted above its neighbours so its border and focus outline are drawn whole rather than clipped by the next button along.',
	],
};
