import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Collapsible: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const COLLAPSIBLE_DOC: ComponentDoc = {
	id: 'collapsible',
	title: 'Collapsible',
	status: 'new',
	category: 'Disclosure',
	ticket: '86bc0kmrb',
	layers: { helm: true, brain: true },
	lead: 'One trigger showing and hiding one region. Accordion without the set — reach for this for an inline "show more", and for Accordion when several sections share a rule about how many can be open.',
	importLine: "import { HlmCollapsible, HlmCollapsibleContent, HlmCollapsibleTrigger } from '@forge-ui';",
	brainLine: "import { BrnCollapsible } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmCollapsible, HlmCollapsibleContent, HlmCollapsibleTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmCollapsible, HlmCollapsibleTrigger, HlmCollapsibleContent],
  template: \`
    <div hlmCollapsible [(open)]="open">
      <button hlmCollapsibleTrigger>
        Advanced settings
        <span data-chevron aria-hidden="true">⌄</span>
      </button>
      <div hlmCollapsibleContent>
        Everything here has a sensible default.
      </div>
    </div>
  \`,
})
export class Demo {
  protected readonly open = signal(false);
}`,
	props: [
		{ name: 'open', type: 'boolean', def: 'false', desc: 'Two-way with [(open)].' },
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'Blocks toggling and dims the trigger. The region keeps whatever state it is in.',
		},
		{ name: '(openChanged)', type: 'output<boolean>', def: '—', desc: 'Emits on every open or close.' },
		{
			name: '[data-chevron]',
			type: 'attribute',
			def: '—',
			desc: 'Any descendant of the trigger carrying it rotates 180° while open — icon, glyph or SVG alike.',
		},
	],
	dos: [
		'Name the trigger by what it reveals, so it reads the same open or closed.',
		'Use it for detail that most people can ignore — advanced options, a long changelog.',
		'Keep the trigger a button, so Space and Enter come for free.',
	],
	donts: [
		"Don't hide anything required to complete the task behind one.",
		"Don't build a set of these by hand when you want one-open-at-a-time — that is Accordion.",
		"Don't swap the trigger's label between states; aria-expanded already reports which one you are in.",
	],
	a11y: [
		'The trigger carries aria-expanded and aria-controls pointing at the region, which gets the matching id.',
		'The region is hidden rather than removed, so it keeps its state and leaves the accessibility tree just as cleanly.',
		'The chevron is decorative — mark it aria-hidden and let aria-expanded carry the state.',
	],
};
