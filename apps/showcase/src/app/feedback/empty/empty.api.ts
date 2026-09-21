import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Empty: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const EMPTY_DOC: ComponentDoc = {
	id: 'empty',
	title: 'Empty',
	status: 'new',
	category: 'Feedback',
	ticket: '86bc0kmye',
	layers: { helm: true, brain: false },
	lead: 'The state a list or page is in when there is nothing to show: icon, headline, explanation and the action that fills it. Three different situations wear it — nothing yet, nothing matched, something failed — and each wants different words.',
	importLine: "import { HlmEmpty, HlmEmptyTitle, HlmEmptyDescription } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmButton, HlmEmpty, HlmEmptyActions, HlmEmptyDescription,
  HlmEmptyMedia, HlmEmptyTitle,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmEmpty, HlmEmptyMedia, HlmEmptyTitle, HlmEmptyDescription,
    HlmEmptyActions, HlmButton,
  ],
  template: \`
    <div hlmEmpty appearance="outline">
      <span hlmEmptyMedia>◇</span>
      <h3 hlmEmptyTitle>No projects yet</h3>
      <p hlmEmptyDescription>
        A project groups the work that deploys together.
      </p>
      <div hlmEmptyActions>
        <button hlmButton color="primary">Create a project</button>
      </div>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{ name: 'size', type: "'default' | 'sm' | 'lg'", def: "'default'", desc: 'Padding and the gap between parts.' },
		{
			name: 'appearance',
			type: "'plain' | 'outline'",
			def: "'plain'",
			desc: 'outline adds a dashed border, which suits an empty state filling a panel that already has edges.',
		},
		{
			name: 'hlmEmptyMedia',
			type: 'directive',
			def: '—',
			desc: 'The icon or illustration. aria-hidden, since the headline says what is going on.',
		},
		{
			name: 'hlmEmptyTitle / hlmEmptyDescription',
			type: 'directive',
			def: '—',
			desc: 'Headline and explanation. Put the title on a real heading at the level your page calls for.',
		},
		{
			name: 'hlmEmptyActions',
			type: 'directive',
			def: '—',
			desc: 'The action that fills the emptiness — usually one button.',
		},
	],
	dos: [
		'Say which of the three situations it is: nothing yet, nothing matched, or something failed.',
		'Give a genuinely empty state the action that creates the first thing.',
		'Tell a filtered-empty state what to change, not just that there are no results.',
	],
	donts: [
		'Don’t say "No projects" when a filter simply missed — that misleads the user about their data.',
		'Don’t leave an empty state without a way forward; a dead end is worse than a blank area.',
		'Don’t expect it to be announced on its own — it has no live region.',
	],
	a11y: [
		'No role and no live region: an empty state that replaces a list after a search should be announced by whatever owns that search, which this component cannot see.',
		'The media is aria-hidden, because the headline carries the message.',
		'The title styles a heading rather than rendering one, so the page outline stays yours.',
	],
};
