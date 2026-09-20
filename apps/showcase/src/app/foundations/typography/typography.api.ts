import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Typography: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TYPOGRAPHY_DOC: ComponentDoc = {
	id: 'typography',
	title: 'Typography',
	status: 'new',
	category: 'Foundations',
	ticket: '86bc0kpeh',
	layers: { shell: true, core: false },
	lead: 'The type scale as directives over the .shl-* classes in styles.css. Applied to the element you choose, because the heading level belongs to your document outline rather than to how big the text looks.',
	importLine: "import { HlmH1, HlmP, HlmLead } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmBlockquote, HlmCode, HlmH1, HlmH2, HlmLead, HlmP, HlmUl } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmH1, HlmH2, HlmLead, HlmP, HlmBlockquote, HlmCode, HlmUl],
  template: \`
    <h1 hlmH1>Forge UI</h1>
    <p hlmLead>An Angular component library in two layers.</p>

    <h2 hlmH2>Installing</h2>
    <p hlmP>Add the package and import <code hlmCode>styles.css</code>.</p>

    <!-- the level is yours: hlmH1 on an h2 is legitimate -->
    <h2 hlmH1>A section that happens to be the largest thing here</h2>

    <ul hlmUl>
      <li>Headless behaviour primitives</li>
      <li>Tailwind-styled shells on top</li>
    </ul>

    <blockquote hlmBlockquote>Bring your own design system.</blockquote>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'hlmH1 / hlmH2 / hlmH3 / hlmH4',
			type: 'directive',
			def: '—',
			desc: 'The heading scale. Put them on whichever heading element your outline calls for.',
		},
		{
			name: 'hlmP / hlmLead / hlmLarge / hlmSmall / hlmMuted',
			type: 'directive',
			def: '—',
			desc: 'Body copy, the opening paragraph under a title, emphasis, fine print and secondary text.',
		},
		{
			name: 'hlmBlockquote / hlmCode / hlmUl',
			type: 'directive',
			def: '—',
			desc: 'Apply each to its matching element — blockquote, code, ul — which is where the semantics come from.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the scale class with hlm().' },
	],
	dos: [
		'Choose the element for the outline and the directive for the size; they are separate decisions.',
		'Use hlmLead for the one paragraph that introduces a page.',
		'Reach for the .shl-* classes directly in prose Angular never renders.',
	],
	donts: [
		'Don’t pick a heading level to get a font size — that is what these directives are for.',
		'Don’t skip a heading level to make something look right; the outline is what a screen reader navigates by.',
		'Don’t put hlmCode on a div; use a code element so it is announced as code.',
	],
	a11y: [
		'Directives rather than components, so the element — and therefore the semantics — stays yours.',
		'A heading level is a landmark in the document outline. Making it a consequence of the visual size is how outlines end up unnavigable.',
		'The scale lives in CSS, so the same styles apply to prose rendered outside Angular: build-time markdown, an email, a static page.',
	],
};
