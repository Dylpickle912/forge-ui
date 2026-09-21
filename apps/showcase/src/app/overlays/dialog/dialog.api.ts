import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Dialog: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const DIALOG_DOC: ComponentDoc = {
	id: 'dialog',
	title: 'Dialog',
	status: 'stable',
	category: 'Overlays',
	ticket: '86bc0kmy0',
	layers: { helm: true, brain: true },
	lead: 'Modal surface built on the CDK overlay. Open it declaratively with brnDialogTriggerFor or imperatively through HlmDialogService, which wraps your component in a styled panel.',
	importLine: "import { HlmDialogService } from '@forge-ui';",
	brainLine: "import { BrnDialogRef } from '@forge-ui';",
	code: `import { Component, inject } from '@angular/core';
import { HlmButton, HlmDialogService } from '@forge-ui';
import { EditProfile } from './edit-profile';

@Component({
  selector: 'app-demo',
  imports: [HlmButton],
  template: \`<button hlmButton (click)="open()">Edit profile</button>\`,
})
export class Demo {
  private readonly dialog = inject(HlmDialogService);

  public open(): void {
    this.dialog.open(EditProfile, {
      contentClass: 'sm:max-w-[28rem]',
      closeOnBackdropClick: false,
      data: { userId: 7 },
    });
  }
}`,
	props: [
		{
			name: 'role',
			type: "'dialog' | 'alertdialog'",
			def: "'dialog'",
			desc: 'Use alertdialog for destructive confirmations.',
		},
		{
			name: 'closeOnBackdropClick',
			type: 'boolean',
			def: 'true',
			desc: 'Set false for forms with unsaved input.',
		},
		{
			name: 'disableClose',
			type: 'boolean',
			def: 'false',
			desc: 'Blocks Escape dismissal. It does not touch the backdrop — pair it with closeOnBackdropClick: false to remove both ways out. Buttons calling close() keep working either way.',
		},
		{
			name: 'autoFocus',
			type: 'AutoFocusTarget | string',
			def: "'first-tabbable'",
			desc: 'Element focused when the panel opens.',
		},
		{
			name: 'contentClass',
			type: 'string',
			def: 'undefined',
			desc: 'Merged onto the panel — the usual place to set max-width.',
		},
		{
			name: 'data',
			type: 'DialogContext',
			def: 'undefined',
			desc: 'Injected into the opened component through DIALOG_DATA.',
		},
	],
	dos: [
		'Name the primary action by its verb — Delete, not OK.',
		'Set disableClose and closeOnBackdropClick: false together on flows that would lose user input.',
		'Keep a dialog to one decision.',
	],
	donts: [
		"Don't open a dialog from a dialog.",
		"Don't use a dialog for non-blocking feedback — use a toast.",
		"Don't let content scroll the page behind the backdrop.",
	],
	a11y: [
		'Focus is trapped inside the panel and restored to the trigger on close (restoreFocus).',
		'The trigger carries aria-haspopup="dialog", aria-expanded and aria-controls.',
		'ariaLabelledBy and ariaDescribedBy are wired from hlmDialogTitle and hlmDialogDescription.',
	],
};
