import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Scroll Area: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SCROLL_AREA_DOC: ComponentDoc = {
	id: 'scroll-area',
	title: 'Scroll Area',
	status: 'new',
	category: 'Layout',
	ticket: '86bc0kncy',
	layers: { helm: true, brain: false },
	lead: 'A scroll container with the library’s scrollbar styling. A native scroller with styled scrollbars, not a JavaScript one with synthetic ones — replacing the browser’s scrolling costs more than it buys.',
	importLine: "import { HlmScrollArea } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmScrollArea } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmScrollArea],
  template: \`
    <!-- it needs a height; a scroll area with no constraint has nothing to scroll -->
    <div hlmScrollArea class="h-48 rounded-pulsar-default border p-4">
      <!-- a long list -->
    </div>

    <div hlmScrollArea orientation="horizontal" class="w-full">
      <div class="flex gap-3">
        <!-- a wide row -->
      </div>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal' | 'both'",
			def: "'vertical'",
			desc: 'Which axis scrolls. vertical also hides horizontal overflow, so a stray wide child cannot introduce a second scrollbar.',
		},
		{
			name: 'focusable',
			type: 'boolean',
			def: 'true',
			desc: 'Whether the container takes focus so it can be scrolled by keyboard. Turn it off only when the content is made entirely of focusable things.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Give it a height or a max-height — otherwise there is nothing to scroll.',
		'Leave focusable on when the content is text, so it can be read by keyboard.',
		'Turn focusable off when every child is already a link or a button; tabbing through them scrolls it anyway.',
	],
	donts: [
		'Don’t reimplement scrolling in JavaScript to style a scrollbar; you lose momentum, find-in-page and platform behaviour.',
		'Don’t nest scroll areas — the user cannot tell which one their wheel is aimed at.',
		'Don’t hide the scrollbar entirely; overflow with no visible affordance is content nobody finds.',
	],
	a11y: [
		'A scrollable region that is not focusable can be scrolled with a mouse and by nothing else. Firefox adds the tab stop itself; other browsers do not, so this does.',
		'When focusable, it takes role="group" so the stop is announced as something rather than as a bare tab landing.',
		'Arrow keys, Page Up/Down and Home/End all work, because the scrolling is the browser’s rather than a reimplementation.',
		'The scrollbar styling comes from the rules already in styles.css, so it matches every other scrollable surface.',
	],
};
