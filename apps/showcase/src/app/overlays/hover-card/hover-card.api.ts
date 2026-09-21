import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Hover Card: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const HOVER_CARD_DOC: ComponentDoc = {
	id: 'hover-card',
	title: 'Hover Card',
	status: 'new',
	category: 'Overlays',
	ticket: '86bc0kn1a',
	layers: { helm: true, brain: true },
	lead: 'A rich preview that opens on hover and focus after a delay — Popover positioning with Tooltip triggering. Unlike a tooltip it can hold links, which is why the delays and the pointer handover matter.',
	importLine: "import { HlmHoverCardContent } from '@forge-ui';",
	brainLine: "import { BrnHoverCard, BrnHoverCardTrigger } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmHoverCardContent } from '@forge-ui';
import { BrnHoverCard, BrnHoverCardContent, BrnHoverCardTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmHoverCardContent, BrnHoverCard, BrnHoverCardContent, BrnHoverCardTrigger],
  template: \`
    <brn-hover-card #card side="bottom" align="start">
      <div hlmHoverCardContent *brnHoverCardContent>
        <strong>Ada Lovelace</strong>
        <p>Wrote the first algorithm intended for a machine.</p>
        <a href="/people/ada">See profile</a>
      </div>
    </brn-hover-card>

    <a [brnHoverCardTrigger]="card" href="/people/ada">&#64;ada</a>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'showDelay',
			type: 'number',
			def: '400',
			desc: 'How long the pointer must rest before it opens, so drifting across a link does not flash a card.',
		},
		{
			name: 'hideDelay',
			type: 'number',
			def: '200',
			desc: 'The grace period after leaving. It has to outlast the trip from trigger to panel, or the card closes on the way.',
		},
		{
			name: 'side / align',
			type: "'top'|'right'|'bottom'|'left' / 'start'|'center'|'end'",
			def: "'bottom' / 'center'",
			desc: 'Inherited from Popover, along with sideOffset and alignOffset.',
		},
		{
			name: 'brnHoverCardTrigger',
			type: 'BrnHoverCard',
			def: '—',
			desc: 'The card this element opens. Works on a link or a button — anything focusable.',
		},
	],
	dos: [
		'Put a hover card on something that is already a link, so the preview supplements a destination that exists.',
		'Keep the delays long enough that moving the pointer across the trigger does not open it.',
		'Repeat anything important in the page itself — a hover card is never the only route.',
	],
	donts: [
		'Don’t put anything essential only in a hover card; there is no touch equivalent.',
		'Don’t use one where a Tooltip would do — a line of text does not need a panel.',
		'Don’t open one on click; that is a Popover.',
	],
	a11y: [
		'It opens on focus as well as hover, and immediately rather than after the delay, because tabbing to something is already a commitment.',
		'The panel keeps the card open while the pointer or focus is inside it, so the links within are actually reachable — without that the card closes the moment the pointer leaves the trigger.',
		'Escape closes it, and the trigger reports aria-expanded.',
		'There is no touch equivalent for hover, so the content must exist elsewhere too.',
	],
};
