import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Alert Dialog: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const ALERT_DIALOG_DOC: ComponentDoc = {
	id: 'alert-dialog',
	title: 'Alert Dialog',
	status: 'new',
	category: 'Overlays',
	ticket: '86bc0kmfy',
	layers: { helm: true, brain: true },
	lead: 'A dialog that will not be dismissed by accident. Clicking the backdrop and pressing Escape are both off, so the user has to answer — use it when walking away halfway would leave things worse than either answer.',
	importLine: "import { HlmAlertDialog } from '@forge-ui';",
	brainLine: "import { BrnAlertDialog } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmAlertDialog, HlmButton, HlmDialogContent, HlmDialogDescription,
  HlmDialogFooter, HlmDialogHeader, HlmDialogTitle,
} from '@forge-ui';
import { BrnDialogClose, BrnDialogTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmAlertDialog, HlmButton, HlmDialogContent, HlmDialogHeader,
    HlmDialogFooter, HlmDialogTitle, HlmDialogDescription,
    BrnDialogTrigger, BrnDialogClose,
  ],
  template: \`
    <hlm-alert-dialog #confirm>
      <hlm-dialog-content class="sm:max-w-[26rem]">
        <hlm-dialog-header>
          <h3 hlmDialogTitle>Delete this workspace?</h3>
          <p hlmDialogDescription>
            Every project in it is deleted too. This cannot be undone.
          </p>
        </hlm-dialog-header>
        <hlm-dialog-footer>
          <button hlmButton appearance="outline" brnDialogClose>Keep it</button>
          <button hlmButton color="error" brnDialogClose (click)="remove()">Delete</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-alert-dialog>

    <button hlmButton color="error" [brnDialogTriggerFor]="confirm">Delete workspace</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'role',
			type: "'alertdialog'",
			def: "'alertdialog'",
			desc: 'Fixed by the component. It changes how the dialog is announced, not only how it behaves.',
		},
		{
			name: 'closeOnBackdropClick',
			type: 'boolean',
			def: 'false',
			desc: 'Off by default, unlike Dialog. Turning it back on usually means you wanted a Dialog.',
		},
		{
			name: 'disableClose',
			type: 'boolean',
			def: 'true',
			desc: 'Escape does not dismiss it. The answer has to come from a button.',
		},
		{
			name: 'hasBackdrop',
			type: 'boolean',
			def: 'true',
			desc: 'Dims the page behind, so it is clear nothing else is reachable until this is answered.',
		},
		{
			name: 'brnDialogClose',
			type: 'directive',
			def: '—',
			desc: 'On a button inside, closes the dialog. Both answers need one.',
		},
	],
	dos: [
		'Name the action by its verb — Delete, not OK — so the buttons can be told apart without the text above.',
		'Say what is irreversible in the description, not just in the title.',
		'Give the safe answer to the outline button and the consequential one to the coloured button.',
	],
	donts: [
		"Don't use an alert dialog for anything the user could simply undo — a Dialog they can dismiss is kinder.",
		"Don't leave a way out that is neither answer; that is what this component removes.",
		"Don't stack one over another dialog.",
	],
	a11y: [
		'role="alertdialog" makes assistive tech read the description on open rather than waiting to be asked — the point is that it gets read.',
		'Focus is trapped in the panel and returned to the trigger on close, inherited from Dialog.',
		'hlmDialogTitle and hlmDialogDescription supply the accessible name and description.',
		'With Escape and the backdrop both off, every path out is a real button, so nothing is reachable by keyboard that is not an answer.',
	],
};
