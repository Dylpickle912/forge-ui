import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Pagination: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const PAGINATION_DOC: ComponentDoc = {
	id: 'pagination',
	title: 'Pagination',
	status: 'new',
	category: 'Navigation',
	ticket: '86bc0kn91',
	layers: { helm: true, brain: true },
	lead: 'Page links with previous and next controls, and ellipsis truncation for long ranges. It holds the page and works out which numbers to show; it does not navigate, so a page can stay a real URL.',
	importLine: "import { HlmPagination, HlmPaginationLink } from '@forge-ui';",
	brainLine: "import { BrnPagination, paginationSlots } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import {
  HlmPagination, HlmPaginationEllipsis, HlmPaginationLink, HlmPaginationList,
} from '@forge-ui';
import { BrnPagination } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmPagination, HlmPaginationList, HlmPaginationLink, HlmPaginationEllipsis, BrnPagination],
  template: \`
    <nav hlmPagination #p="brnPagination" [(page)]="page" [total]="20">
      <ol hlmPaginationList>
        <li>
          <button hlmPaginationLink [disabled]="!p.canGoPrevious()" (click)="p.previous()">
            Previous
          </button>
        </li>

        @for (slot of p.slots(); track $index) {
          <li>
            @if (slot === 'ellipsis') {
              <span hlmPaginationEllipsis aria-label="More pages">…</span>
            } @else {
              <button
                hlmPaginationLink
                [active]="slot === p.page()"
                [attr.aria-label]="'Page ' + slot"
                (click)="p.goTo(slot)"
              >{{ slot }}</button>
            }
          </li>
        }

        <li>
          <button hlmPaginationLink [disabled]="!p.canGoNext()" (click)="p.next()">Next</button>
        </li>
      </ol>
    </nav>
  \`,
})
export class Demo {
  protected readonly page = signal(1);
}`,
	props: [
		{ name: 'page', type: 'number', def: '1', desc: 'The current page, two-way with [(page)]. Clamped to the range.' },
		{ name: 'total', type: 'number', def: '1', desc: 'How many pages there are.' },
		{
			name: 'siblings',
			type: 'number',
			def: '1',
			desc: 'How many pages to show either side of the current one. The window keeps a constant width, sliding rather than shrinking at the ends.',
		},
		{
			name: 'slots()',
			type: 'Signal<(number | "ellipsis")[]>',
			def: '—',
			desc: 'What to render. A gap only appears where it hides more than one page.',
		},
		{
			name: 'canGoPrevious() / canGoNext()',
			type: 'Signal<boolean>',
			def: '—',
			desc: 'For disabling the ends, so there is nowhere pointless to click.',
		},
		{ name: '(changed)', type: 'output<number>', def: '—', desc: 'Emits the new page.' },
	],
	dos: [
		'Give the nav a label — a page with two paginated tables needs to tell them apart.',
		'Use anchors when pages are real URLs, so they can be opened in a new tab.',
		'Label each number "Page 4" rather than leaving a bare digit for a screen reader to read.',
	],
	donts: [
		'Don’t hide a single page behind an ellipsis; it costs the same width and takes away somewhere to click.',
		'Don’t let the control change width as the user pages, or the numbers move under the pointer.',
		'Don’t paginate what could just scroll — a list of twelve does not need pages.',
	],
	a11y: [
		'A <nav> landmark with its own label, so it is distinguishable from other navigation.',
		'An ordered list, because the sequence is the meaning.',
		'The current page carries aria-current="page" — without it, a screen reader reads twelve numbers with no indication of where you are.',
		'The ellipsis keeps an accessible name; a control that silently jumps from 3 to 20 misrepresents how much is there.',
	],
};
