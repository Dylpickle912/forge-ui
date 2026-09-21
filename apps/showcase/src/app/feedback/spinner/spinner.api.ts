import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Spinner: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SPINNER_DOC: ComponentDoc = {
	id: 'spinner',
	title: 'Spinner',
	status: 'stable',
	category: 'Feedback',
	ticket: '86bc0knpy',
	layers: { helm: true, brain: false },
	lead: 'An indeterminate progress indicator sized in em, so it inherits the type scale of whatever it sits in. Projected content becomes its screen-reader label.',
	importLine: "import { HlmSpinner } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmSpinner } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmSpinner],
  template: \`
    <hlm-spinner class="text-2xl">Loading projects</hlm-spinner>

    <button hlmButton color="primary" disabled>
      <hlm-spinner class="text-pulsar-primary-background-text" />
      Deploying
    </button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'class',
			type: 'ClassValue',
			def: "''",
			desc: 'Merged with hlm(). Set font-size to size it and text colour to tint it.',
		},
		{ name: '<ng-content>', type: 'string', def: '—', desc: 'Rendered in an sr-only span as the accessible label.' },
	],
	dos: [
		'Give every spinner a projected label describing what is loading.',
		'Size it with the surrounding text scale rather than a fixed pixel width.',
		'Prefer a skeleton when you know the shape of the incoming content.',
	],
	donts: [
		"Don't show a spinner for operations under about 300ms — it reads as a flash.",
		"Don't use a spinner for determinate progress.",
		"Don't stack more than one spinner in a view.",
	],
	a11y: [
		'The host carries role="status", so the label is announced politely when it appears.',
		'The SVG itself is aria-hidden — only the projected label is read.',
		'The animation keeps running under prefers-reduced-motion at the same rate, with no flashing.',
	],
};
