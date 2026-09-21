import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Tabs: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TABS_DOC: ComponentDoc = {
	id: 'tabs',
	title: 'Tabs',
	status: 'new',
	category: 'Navigation',
	ticket: '86bc0knua',
	layers: { helm: true, brain: true },
	lead: 'One panel visible at a time. The strip is a single tab stop with arrow keys moving between tabs; activationMode decides whether moving also selects, or whether Enter has to commit.',
	importLine: "import { HlmTab, HlmTabList, HlmTabPanel, HlmTabs } from '@forge-ui';",
	brainLine: "import { BrnTabs } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmTab, HlmTabList, HlmTabPanel, HlmTabs } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmTabs, HlmTabList, HlmTab, HlmTabPanel],
  template: \`
    <div hlmTabs [(value)]="tab">
      <div hlmTabList>
        <button hlmTab value="overview">Overview</button>
        <button hlmTab value="usage">Usage</button>
        <button hlmTab value="billing" disabled>Billing</button>
      </div>

      <div hlmTabPanel="overview">What this workspace is for.</div>
      <div hlmTabPanel="usage">Requests this month.</div>
      <div hlmTabPanel="billing">Your plan.</div>
    </div>
  \`,
})
export class Demo {
  protected readonly tab = signal('overview');
}

// panels that fetch: arrow to move, Enter to commit
// <div hlmTabs activationMode="manual">`,
	props: [
		{
			name: 'value',
			type: 'string | null',
			def: 'null',
			desc: 'The selected tab, two-way with [(value)]. Falls back to the first enabled tab, so a set with no value still shows a panel.',
		},
		{
			name: 'activationMode',
			type: "'automatic' | 'manual'",
			def: "'automatic'",
			desc: 'automatic selects as you arrow through. manual moves focus only, and Enter or Space commits — use it when a panel fetches.',
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			def: "'horizontal'",
			desc: 'Which arrows apply, and which edge the strip and the active marker sit on.',
		},
		{ name: 'value (hlmTab)', type: 'string', def: '—', desc: 'Required. Pairs the tab with the panel of the same value.' },
		{ name: 'disabled (hlmTab)', type: 'boolean', def: 'false', desc: 'Skipped by the arrow keys rather than focused and ignored.' },
		{
			name: 'hlmTabPanel',
			type: 'string',
			def: '—',
			desc: 'Required. The value of the tab this panel belongs to.',
		},
		{ name: '(changed)', type: 'output<string>', def: '—', desc: 'Emits the newly selected value.' },
	],
	dos: [
		'Use manual activation when a panel fetches, so arrowing past five tabs does not fire five requests.',
		'Keep the tab labels short enough that the strip does not wrap.',
		'Use tabs for alternate views of one subject, not for steps in a sequence.',
	],
	donts: [
		"Don't put a tab set inside a tab set.",
		"Don't use tabs where the panels should be compared side by side.",
		"Don't hide a required form field behind an unselected tab — validation will fail somewhere the user cannot see.",
	],
	a11y: [
		'role="tablist" with role="tab" buttons and role="tabpanel" panels; each tab points at its panel with aria-controls and each panel back with aria-labelledby.',
		'One tab stop for the strip: only the selected tab is in the tab order, so Tab moves into the strip and then on into the panel.',
		'Arrows respect the orientation — a horizontal strip answers to Left and Right only, so Up and Down still scroll the page.',
		'The active panel carries tabindex="0", so a panel with no focusable content of its own is still reachable.',
		'Inactive panels are hidden rather than removed, which keeps their state and takes them out of the accessibility tree just the same.',
	],
};
