import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Breadcrumb: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const BREADCRUMB_DOC: ComponentDoc = {
	id: 'breadcrumb',
	title: 'Breadcrumb',
	status: 'new',
	category: 'Navigation',
	ticket: '86bc0kmkf',
	layers: { shell: true, core: false },
	lead: 'The trail back up the hierarchy from the page you are on. Shell-only: a breadcrumb is a list of links, and every semantic that matters comes from the elements themselves.',
	importLine: "import { HlmBreadcrumb, HlmBreadcrumbList, HlmBreadcrumbItem } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmBreadcrumb, HlmBreadcrumbEllipsis, HlmBreadcrumbItem, HlmBreadcrumbLink,
  HlmBreadcrumbList, HlmBreadcrumbPage, HlmBreadcrumbSeparator,
} from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmBreadcrumb, HlmBreadcrumbList, HlmBreadcrumbItem, HlmBreadcrumbLink,
    HlmBreadcrumbPage, HlmBreadcrumbSeparator, HlmBreadcrumbEllipsis,
  ],
  template: \`
    <nav hlmBreadcrumb>
      <ol hlmBreadcrumbList>
        <li hlmBreadcrumbItem>
          <a hlmBreadcrumbLink href="/">Home</a>
          <span hlmBreadcrumbSeparator>/</span>
        </li>
        <li hlmBreadcrumbItem>
          <a hlmBreadcrumbLink href="/projects">Projects</a>
          <span hlmBreadcrumbSeparator>/</span>
        </li>
        <li hlmBreadcrumbItem>
          <span hlmBreadcrumbPage>Forge UI</span>
        </li>
      </ol>
    </nav>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'label',
			type: 'string',
			def: "'Breadcrumb'",
			desc: 'The nav landmark’s accessible name — what tells it apart from the other navigation on the page.',
		},
		{
			name: 'hlmBreadcrumbPage',
			type: 'directive',
			def: '—',
			desc: 'The current page. Not a link, and carries aria-current="page".',
		},
		{
			name: 'hlmBreadcrumbSeparator',
			type: 'directive',
			def: '—',
			desc: 'The mark between steps. aria-hidden, since the list structure already separates them.',
		},
		{
			name: 'hlmBreadcrumbEllipsis',
			type: 'directive',
			def: '—',
			desc: 'Stands in for omitted steps. Give it an accessible name — "more pages" is real information.',
		},
	],
	dos: [
		'Use an ordered list: the order is the meaning, saying which page contains which.',
		'Make the last item the current page rather than a link back to itself.',
		'Collapse the middle of a long trail with the ellipsis, keeping the first and last.',
	],
	donts: [
		"Don't use a breadcrumb to show where someone has been — it shows where they are.",
		"Don't link the current page; it is a dead end.",
		"Don't let the separator be announced — a slash read between every pair is noise.",
	],
	a11y: [
		'A <nav> landmark named "Breadcrumb", so it is distinguishable from the other navigation on the page.',
		'An ordered list, because the sequence carries the hierarchy.',
		'The current page is marked aria-current="page" and is not a link.',
		'Separators are aria-hidden and presentational; the ellipsis is not, because omitted steps are worth knowing about.',
	],
};
