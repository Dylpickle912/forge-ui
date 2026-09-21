import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Popover: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const POPOVER_DOC: ComponentDoc = {
	id: 'popover',
	title: 'Popover',
	status: 'stable',
	category: 'Overlays',
	ticket: '86bc0kn9u',
	layers: { helm: true, brain: true },
	lead: 'A non-modal overlay anchored to its trigger. BrnPopover extends the dialog primitive with side / align positioning and no backdrop, so the page stays interactive.',
	importLine: "import { HlmPopoverContent } from '@forge-ui';",
	brainLine: "import { BrnPopover, BrnPopoverTrigger } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { BrnPopover, BrnPopoverContent, BrnPopoverTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmButton, HlmPopoverContent,
    BrnPopover, BrnPopoverContent, BrnPopoverTrigger,
  ],
  template: \`
    <brn-popover #popover side="bottom" align="center" [sideOffset]="8">
      <div hlmPopoverContent *brnPopoverContent>
        <p class="text-sm">Builds run on every push to a tracked branch.</p>
      </div>
    </brn-popover>

    <button hlmButton appearance="outline" [brnPopoverTriggerFor]="popover">
      Build settings
    </button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			def: "'bottom'",
			desc: 'Preferred edge of the trigger to attach to; flips when it would overflow.',
		},
		{ name: 'align', type: "'start' | 'center' | 'end'", def: "'center'", desc: 'Alignment along the chosen side.' },
		{ name: 'sideOffset', type: 'number', def: '5', desc: 'Gap in px between the trigger and the panel.' },
		{ name: 'alignOffset', type: 'number', def: '0', desc: 'Shift in px along the alignment axis.' },
		{
			name: 'closeOnOutsidePointerEvents',
			type: 'boolean',
			def: 'true',
			desc: 'Dismiss on a pointer event outside the panel.',
		},
	],
	dos: [
		'Keep popover content short — it is a footnote, not a page.',
		'Match the panel width to the trigger when it is a menu-like list.',
		'Use a popover when the page behind must stay usable; use a dialog when it must not.',
	],
	donts: [
		"Don't put a form that can fail validation in a popover.",
		"Don't nest popovers.",
		"Don't open a popover on hover — that is a tooltip.",
	],
	a11y: [
		'The trigger carries aria-haspopup, aria-expanded and aria-controls from BrnDialogTrigger.',
		'Escape closes the panel and returns focus to the trigger.',
		'The panel exposes data-state="open" | "closed" for enter/exit animation hooks.',
	],
};
