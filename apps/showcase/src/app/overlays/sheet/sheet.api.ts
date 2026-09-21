import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Sheet: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const SHEET_DOC: ComponentDoc = {
	id: 'sheet',
	title: 'Sheet',
	status: 'stable',
	category: 'Overlays',
	ticket: '86bc0knmq',
	layers: { helm: true, brain: true },
	lead: 'An edge-anchored dialog. Same overlay machinery as Dialog, positioned against one side of the viewport and sized to its content.',
	importLine: "import { HlmSheet, HlmSheetContent } from '@forge-ui';",
	brainLine: "import { BrnSheetContent } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmButton, HlmSheet, HlmSheetContent,
  HlmSheetHeader, HlmSheetTitle, HlmSheetDescription,
} from '@forge-ui';
import { BrnDialogTrigger, BrnSheetContent } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmButton, HlmSheet, HlmSheetContent, HlmSheetHeader,
    HlmSheetTitle, HlmSheetDescription, BrnDialogTrigger, BrnSheetContent,
  ],
  template: \`
    <hlm-sheet #sheet side="right">
      <hlm-sheet-content *brnSheetContent>
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Workspace settings</h3>
          <p hlmSheetDescription>Applies to every project in this workspace.</p>
        </hlm-sheet-header>
      </hlm-sheet-content>
    </hlm-sheet>

    <button hlmButton [brnDialogTriggerFor]="sheet">Open sheet</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			def: "'right'",
			desc: 'Viewport edge the panel is anchored to.',
		},
		{ name: 'hasBackdrop', type: 'boolean', def: 'true', desc: 'Renders the dimming overlay behind the panel.' },
		{
			name: 'closeOnBackdropClick',
			type: 'boolean',
			def: 'true',
			desc: 'Dismiss when the backdrop is clicked.',
		},
		{
			name: 'state',
			type: "'open' | 'closed' | null",
			def: 'null',
			desc: 'Drive the sheet from your own signal instead of a trigger.',
		},
		{ name: 'stateChanged', type: 'output<BrnDialogState>', def: '—', desc: 'Emits on every open/close transition.' },
	],
	dos: [
		'Use a sheet for a side task that keeps the page context visible.',
		'Anchor navigation sheets to the leading edge and detail sheets to the trailing edge.',
		'Give the panel a title so the overlay is labelled.',
	],
	donts: [
		"Don't put a multi-step wizard in a sheet — use a route.",
		"Don't open a sheet over a dialog.",
		"Don't rely on the backdrop alone to dismiss; keep a visible close control.",
	],
	a11y: [
		'The panel is a CDK dialog: focus is trapped and returned to the trigger on close.',
		'hlmSheetTitle and hlmSheetDescription supply the accessible name and description.',
		'Escape closes the sheet unless disableClose is set.',
	],
};
