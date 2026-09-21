import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Carousel: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const CAROUSEL_DOC: ComponentDoc = {
	id: 'carousel',
	title: 'Carousel',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kmnz',
	layers: { helm: true, brain: true },
	lead: 'A horizontally scrolling, snapping track with previous and next controls. A native scroller with CSS scroll snapping, not a transform-driven slider — so swiping, momentum and keyboard scrolling all work without being reimplemented.',
	importLine: "import { HlmCarousel, HlmCarouselItem, HlmCarouselControl } from '@forge-ui';",
	brainLine: "import { BrnCarousel } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmCarousel, HlmCarouselControl, HlmCarouselItem } from '@forge-ui';
import { BrnCarousel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmCarousel, HlmCarouselItem, HlmCarouselControl, BrnCarousel],
  template: \`
    <div hlmCarousel #c="brnCarousel" aria-label="Recent projects">
      @for (item of items; track item.id) {
        <div hlmCarouselItem class="w-64">…</div>
      }
    </div>

    <button hlmCarouselControl
      [disabled]="!c.canScrollPrevious()"
      (click)="c.scrollBy(-1)"
      aria-label="Previous">‹</button>

    <button hlmCarouselControl
      [disabled]="!c.canScrollNext()"
      (click)="c.scrollBy(1)"
      aria-label="Next">›</button>
  \`,
})
export class Demo {
  protected readonly items = [];
}`,
	props: [
		{
			name: 'step',
			type: "'item' | 'page'",
			def: "'item'",
			desc: 'How far one press moves: one slide, or a whole viewport.',
		},
		{
			name: 'canScrollPrevious() / canScrollNext()',
			type: 'Signal<boolean>',
			def: '—',
			desc: 'For disabling the controls at the ends. Allows a pixel of slack, since scroll positions are fractional after a snap.',
		},
		{
			name: 'index() / count()',
			type: 'Signal<number>',
			def: '—',
			desc: 'Which slide is nearest the start, and how many there are — for dot indicators.',
		},
		{
			name: 'scrollBy(direction) / scrollToIndex(i)',
			type: 'method',
			def: '—',
			desc: 'Move by one step, or jump to a slide. Both scroll smoothly.',
		},
		{ name: '(indexChanged)', type: 'output<number>', def: '—', desc: 'Emits as the track scrolls past each slide.' },
	],
	dos: [
		'Give the track an aria-label saying what the set is.',
		'Disable the controls at the ends, so there is nowhere pointless to press.',
		'Make sure everything in the carousel is reachable some other way too.',
	],
	donts: [
		'Don’t auto-advance; a carousel that moves on its own is the classic way to lose a reader mid-sentence.',
		'Don’t put anything essential in a carousel — most people never reach slide three.',
		'Don’t rebuild the scrolling with transforms; you lose swipe momentum, keyboard scrolling and find-in-page.',
	],
	a11y: [
		'The track is focusable and answers to the arrow keys, because a carousel advanced only by two small buttons is one most keyboard users cannot work.',
		'role="group" with aria-roledescription="carousel", and each slide the same as a "slide" — so it is announced as what it is.',
		'Position is read back from scrollLeft rather than counted from clicks, so dragging the track by hand keeps the controls and indicators honest.',
		'The scrollbar is hidden because the buttons are the affordance — the one case where hiding it is defensible rather than just tidy.',
	],
};
