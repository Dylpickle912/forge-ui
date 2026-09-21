import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Card: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const CARD_DOC: ComponentDoc = {
	id: 'card',
	title: 'Card',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kmn7',
	layers: { helm: true, brain: false },
	lead: 'A bordered surface with header, content and footer slots — the default container for a block of related content. Presentational: whatever the card holds supplies the meaning.',
	importLine: "import { HlmCard, HlmCardHeader, HlmCardTitle } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmButton, HlmCard, HlmCardContent, HlmCardDescription,
  HlmCardFooter, HlmCardHeader, HlmCardTitle,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmCard, HlmCardHeader, HlmCardTitle, HlmCardDescription,
    HlmCardContent, HlmCardFooter, HlmButton,
  ],
  template: \`
    <div hlmCard class="max-w-[22rem]">
      <div hlmCardHeader>
        <!-- pick the heading level your page outline calls for -->
        <h3 hlmCardTitle>Deploy previews</h3>
        <p hlmCardDescription>A URL for every pull request.</p>
      </div>
      <div hlmCardContent>
        Previews are built on push and torn down when the branch merges.
      </div>
      <div hlmCardFooter>
        <button hlmButton appearance="outline">Learn more</button>
        <button hlmButton color="primary">Enable</button>
      </div>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'outline' | 'raised' | 'ghost'",
			def: "'outline'",
			desc: 'outline is bordered; raised adds a shadow for a card that floats; ghost drops both, for a card that only groups.',
		},
		{
			name: 'padding',
			type: "'default' | 'sm' | 'lg' | 'none'",
			def: "'default'",
			desc: 'none is for a card whose sections pad themselves, or that holds a full-bleed image.',
		},
		{
			name: 'hlmCardTitle',
			type: 'directive',
			def: '—',
			desc: 'Apply it to a real heading. It does not render one, because a card cannot know its level in your outline.',
		},
		{
			name: 'hlmCardFooter',
			type: 'directive',
			def: '—',
			desc: 'Pushed to the bottom with mt-auto, so a row of cards has its actions on one line regardless of body length.',
		},
	],
	dos: [
		'Put the title on a heading at the level your page outline calls for.',
		'Use padding="none" when the card holds an image that should reach its edges.',
		'Let the footer sit last, so cards in a row line their actions up.',
	],
	donts: [
		"Don't make the whole card a link — put the link on the title, so its name is the thing being linked.",
		"Don't nest cards; the borders stop meaning anything.",
		"Don't rely on the card to group content for assistive tech — it has no role. Add one yourself if the group matters.",
	],
	a11y: [
		'A card has no role, because "card" is not a thing assistive tech knows about — the heading and content inside carry the structure.',
		'If a card is a region worth navigating to, give it role="region" and a name yourself; the component will not guess.',
		'The title directive styles a heading rather than rendering one, so the page outline stays yours to control.',
	],
};
