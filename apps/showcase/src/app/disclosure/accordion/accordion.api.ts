import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Accordion: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const ACCORDION_DOC: ComponentDoc = {
	id: 'accordion',
	title: 'Accordion',
	status: 'new',
	category: 'Disclosure',
	ticket: '86bc0kmej',
	layers: { helm: true, brain: true },
	lead: 'A set of collapsible sections sharing a rule about how many can be open. The set owns that, not the sections — in single mode, opening one has to close another, which no individual section can decide.',
	importLine: "import { HlmAccordion, HlmAccordionItem, HlmAccordionTrigger, HlmAccordionContent } from '@forge-ui';",
	brainLine: "import { BrnAccordion } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import {
  HlmAccordion, HlmAccordionContent, HlmAccordionItem, HlmAccordionTrigger,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmAccordion, HlmAccordionItem, HlmAccordionTrigger, HlmAccordionContent],
  template: \`
    <div hlmAccordion [(value)]="open">
      <div hlmAccordionItem="shipping">
        <h3>
          <button hlmAccordionTrigger>
            Shipping <span data-chevron aria-hidden="true">⌄</span>
          </button>
        </h3>
        <div hlmAccordionContent>Free over £50, two to three working days.</div>
      </div>

      <div hlmAccordionItem="returns">
        <h3>
          <button hlmAccordionTrigger>
            Returns <span data-chevron aria-hidden="true">⌄</span>
          </button>
        </h3>
        <div hlmAccordionContent>Thirty days, unworn, receipt or order number.</div>
      </div>
    </div>
  \`,
})
export class Demo {
  protected readonly open = signal<string | null>('shipping');
}`,
	props: [
		{
			name: 'type',
			type: "'single' | 'multiple'",
			def: "'single'",
			desc: 'single holds one value or null; multiple holds an array of the open sections.',
		},
		{
			name: 'value',
			type: 'unknown | unknown[]',
			def: 'null',
			desc: 'Which sections are open, two-way with [(value)]. An array in multiple mode.',
		},
		{
			name: 'collapsible',
			type: 'boolean',
			def: 'true',
			desc: 'In single mode, whether clicking the open section closes it. Set false to always keep one open.',
		},
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'On the set it disables every section; on an item, just that one.',
		},
		{
			name: 'hlmAccordionItem',
			type: 'unknown',
			def: '—',
			desc: "Required. The section's value, matched against the set's value.",
		},
		{ name: '(changed)', type: 'output<unknown>', def: '—', desc: 'Emits the new value on every change.' },
	],
	dos: [
		'Wrap each trigger in a heading of the level that fits your page outline.',
		'Use multiple when sections are independent, and single when they are alternatives.',
		'Set collapsible="false" when one panel should always be showing.',
	],
	donts: [
		"Don't use an accordion for a single section — that is a Collapsible.",
		"Don't hide anything required to complete the task inside a closed section.",
		"Don't nest an accordion in an accordion; the arrow keys stop meaning one thing.",
	],
	a11y: [
		'Every header stays in the tab order, unlike the roving pattern used for Tabs and Menu. The WAI-ARIA accordion pattern keeps them all tabbable because each header is a real control in the page flow — the arrow keys are an addition, not a replacement.',
		'Arrows move between headers and Home and End reach the ends, without opening anything, so the headings can be scanned without expanding each one.',
		'Each trigger carries aria-expanded and aria-controls; each region is role="region" with the matching id.',
		'The trigger is not itself a heading — wrap it in one, since the accordion cannot know where it sits in your outline.',
	],
};
