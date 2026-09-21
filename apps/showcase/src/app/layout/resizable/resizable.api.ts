import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Resizable: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const RESIZABLE_DOC: ComponentDoc = {
	id: 'resizable',
	title: 'Resizable',
	status: 'new',
	category: 'Layout',
	ticket: '86bc0knbq',
	layers: { helm: true, brain: true },
	lead: 'Two panels with a draggable handle between them. The split is a percentage rather than a pixel width, so it survives the window being resized instead of one panel absorbing every change.',
	importLine: "import { HlmResizable, HlmResizablePanel, HlmResizableHandle } from '@forge-ui';",
	brainLine: "import { BrnResizable } from '@forge-ui';",
	code: `import { Component, signal } from '@angular/core';
import { HlmResizable, HlmResizableHandle, HlmResizablePanel } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmResizable, HlmResizablePanel, HlmResizableHandle],
  template: \`
    <div hlmResizable [(size)]="split" [min]="20" [max]="80" class="h-64">
      <div hlmResizablePanel>Navigation</div>
      <div hlmResizableHandle aria-label="Resize navigation"></div>
      <!-- the second panel needs no directive: it takes what is left -->
      <div class="flex-1 min-w-0 overflow-auto">Content</div>
    </div>
  \`,
})
export class Demo {
  protected readonly split = signal(30);
}`,
	props: [
		{
			name: 'size',
			type: 'number',
			def: '50',
			desc: 'The first panel’s size as a percentage, two-way with [(size)]. Clamped to min and max.',
		},
		{ name: 'min / max', type: 'number', def: '10 / 90', desc: 'Limits, as percentages.' },
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			def: "'horizontal'",
			desc: 'Which way the panels sit, and therefore which arrows the handle answers to.',
		},
		{
			name: 'keyboardStep',
			type: 'number',
			def: '2',
			desc: 'How far one arrow-key press moves the handle, in percentage points.',
		},
		{ name: '(resized)', type: 'output<number>', def: '—', desc: 'Emits the new percentage as it changes.' },
	],
	dos: [
		'Give the handle an aria-label naming what it resizes.',
		'Set min and max so neither panel can be collapsed into uselessness.',
		'Give the container a height — a horizontal split still needs one.',
	],
	donts: [
		'Don’t size the panels in pixels; a window resize then falls entirely on one of them.',
		'Don’t put a directive on the second panel — let it take what is left, so the two cannot disagree.',
		'Don’t make the handle only as wide as the line it draws; a two-pixel target is unusable with a trackpad.',
	],
	a11y: [
		'role="separator" with aria-valuenow, aria-valuemin and aria-valuemax — the ARIA window-splitter pattern.',
		'The handle is focusable and answers to the arrow keys, with Home and End sending it to its limits. A divider that can only be dragged cannot be used without a pointer.',
		'Only the arrows for the current orientation are bound, so the others still scroll the page.',
		'The handle’s hit area is wider than its visible line, and dragging suppresses text selection so a drag does not leave the page highlighted.',
	],
};
