import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Item: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const ITEM_DOC: ComponentDoc = {
	id: 'item',
	title: 'Item',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kn48',
	layers: { shell: true, core: false },
	lead: 'One row in a list: leading media, a title and description, and a trailing action, aligned across siblings. The interactive variant is styling only — put the directive on a button or a link when the row really is one.',
	importLine: "import { HlmItem, HlmItemContent, HlmItemTitle } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmItem, HlmItemActions, HlmItemContent, HlmItemDescription,
  HlmItemMedia, HlmItemTitle,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmItem, HlmItemMedia, HlmItemContent, HlmItemTitle,
    HlmItemDescription, HlmItemActions,
  ],
  template: \`
    <!-- the whole row activates: put it on a button -->
    <button hlmItem [interactive]="true" appearance="outline">
      <span hlmItemMedia>◆</span>
      <span hlmItemContent>
        <span hlmItemTitle>Deploy previews</span>
        <span hlmItemDescription>A URL for every pull request.</span>
      </span>
      <span hlmItemActions>→</span>
    </button>

    <!-- only parts activate: leave the row plain -->
    <li hlmItem appearance="divided">
      <span hlmItemContent>
        <a hlmItemTitle href="/issues/1">Focus outline missing</a>
        <span hlmItemDescription>Opened 2 days ago</span>
      </span>
      <span hlmItemActions><button>⋯</button></span>
    </li>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'plain' | 'outline' | 'divided'",
			def: "'plain'",
			desc: 'outline boxes each row; divided separates them with rules, which suits a dense list.',
		},
		{ name: 'size', type: "'default' | 'sm' | 'lg'", def: "'default'", desc: 'Padding and type scale.' },
		{
			name: 'interactive',
			type: 'boolean',
			def: 'false',
			desc: 'Adds the hover and focus treatment. Styling only — it does not make the element clickable.',
		},
		{
			name: 'hlmItemContent',
			type: 'directive',
			def: '—',
			desc: 'The text column. Carries min-w-0, so a long title truncates instead of pushing the trailing action off the row.',
		},
		{
			name: 'hlmItemMedia / hlmItemActions',
			type: 'directive',
			def: '—',
			desc: 'Leading media and trailing content; both stay at their natural width while the middle flexes.',
		},
	],
	dos: [
		'Put the directive on a button or an anchor when the whole row activates, so the semantics come from the element.',
		'Leave the row plain and let the title link and the menu button be the controls when only parts of it activate.',
		'Use divided for dense lists and outline when rows need to read as separate objects.',
	],
	donts: [
		'Don’t make the row interactive and also put a button inside it — that is a button inside a button.',
		'Don’t add role="button" to a div to make a row clickable; use a button.',
		'Don’t rely on truncation to hide something important — the title is what gets cut.',
	],
	a11y: [
		'The directive adds no role. Whether a row is a button, a link or a list item is a decision the element makes, and it is the one assistive tech reads.',
		'interactive only styles hover and focus, so nothing is announced as actionable unless the element genuinely is.',
		'The focus outline is the shared one, so an interactive row matches every other control.',
	],
};
