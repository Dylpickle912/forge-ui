import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Badge: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const BADGE_DOC: ComponentDoc = {
	id: 'badge',
	title: 'Badge',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kmje',
	layers: { shell: true, core: false },
	lead: 'A small status or count marker, in the same semantic colours as Button. Purely presentational — it carries no role, so the word inside has to say what it means.',
	importLine: "import { HlmBadge } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmBadge } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmBadge],
  template: \`
    <span hlmBadge>Draft</span>
    <span hlmBadge color="success">Passing</span>
    <span hlmBadge appearance="flat" color="error">Failed</span>
    <span hlmBadge appearance="outline" color="info">Beta</span>

    <!-- a count needs context beside it; "3" alone is not information -->
    <span>Open issues <span hlmBadge color="primary">3</span></span>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'subtle' | 'flat' | 'outline'",
			def: "'subtle'",
			desc: 'subtle is the quiet default for a label beside text; flat is filled, for something that should be noticed; outline is the lightest.',
		},
		{
			name: 'color',
			type: "'default' | 'primary' | 'success' | 'error' | 'warning' | 'info'",
			def: "'default'",
			desc: 'Semantic intent, matching Button so a status badge and a button agree.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Say the state in words — "Failed", not a red dot.',
		'Give a count something to count: put a label beside it.',
		'Use flat when the badge is the thing to notice, and subtle when it sits beside other text.',
	],
	donts: [
		"Don't rely on colour to carry the meaning; it is reinforcement, not the message.",
		"Don't make a badge interactive — if it can be clicked, it is a Button or a Token.",
		"Don't put a live count in a badge and expect it to be announced; use a live region you control.",
	],
	a11y: [
		'No role and no live region: a badge is a label, and one that announces itself every time a counter ticks is worse than one that says nothing.',
		'Every colour pairing keeps at least 4.5:1 against its own background in both themes.',
		'The text carries the meaning, so a screen reader gets the same information a sighted user does.',
	],
};
