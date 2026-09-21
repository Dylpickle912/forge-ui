import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Input Group: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const INPUT_GROUP_DOC: ComponentDoc = {
	id: 'input-group',
	title: 'Input Group',
	status: 'new',
	category: 'Forms',
	ticket: '86bc0kn2z',
	layers: { helm: true, brain: false },
	lead: 'An input with things welded to one or both ends — a prefix, a unit, a button. The group wears the border and the focus outline so the assembly reads as one field rather than a box next to a box.',
	importLine: "import { HlmInputGroup, HlmInputGroupAddon } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmInputGroup, HlmInputGroupAddon, HlmInputGroupButton, HlmLabel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmInputGroup, HlmInputGroupAddon, HlmInputGroupButton, HlmLabel],
  template: \`
    <label hlmLabel for="price">Price</label>
    <div hlmInputGroup>
      <span hlmInputGroupAddon aria-hidden="true">£</span>
      <input id="price" type="number" placeholder="0.00" />
      <span hlmInputGroupAddon>per month</span>
    </div>

    <div hlmInputGroup>
      <input placeholder="Search components" />
      <button hlmInputGroupButton>Search</button>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: '32px, 24px and 40px, matching Input and Select so a form stays on one rhythm.',
		},
		{
			name: 'error',
			type: 'boolean',
			def: 'false',
			desc: 'Error border, and the focus outline switches to the error colour.',
		},
		{
			name: 'hlmInputGroupAddon',
			type: 'directive',
			def: '—',
			desc: 'Static text or an icon at either end. Mark it aria-hidden when it only repeats the label.',
		},
		{
			name: 'hlmInputGroupButton',
			type: 'directive',
			def: '—',
			desc: 'An interactive end cap. Lifted on focus so its outline is not clipped by the group.',
		},
	],
	dos: [
		'Put a plain <input> inside — not hlmInput, whose standalone chrome fights the group.',
		'Leave an addon readable when it carries meaning the label does not, like the unit of a number.',
		'Match the group size to the other controls in the form.',
	],
	donts: [
		"Don't use an addon as the field's only label; it is decoration beside a control, not a name for it.",
		"Don't weld more than one button to an end — past that it is a toolbar, not a field.",
		"Don't nest an input group inside another.",
	],
	a11y: [
		'The group takes the focus outline with focus-within, so focusing the inner control lights up the whole field rather than just the middle of it.',
		'The inner input keeps its own label, id and validation — the group is presentation around it and claims no semantics.',
		'An addon that repeats the label should be aria-hidden, and one that adds meaning should not.',
		'A button in the group is lifted above its neighbours on focus, so its outline is drawn whole despite the clipped corners.',
	],
};
