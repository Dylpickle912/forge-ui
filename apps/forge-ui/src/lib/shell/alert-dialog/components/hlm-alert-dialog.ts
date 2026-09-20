import { Component, forwardRef, ViewEncapsulation } from '@angular/core';
import { CorDialog, CorDialogOverlay } from '../../../core';
import { CorAlertDialog } from '../../../core/alert-dialog/cor-alert-dialog';
import { provideCorDialogDefaultOptions } from '../../../core/dialog/cor-dialog-token';

/**
 * Styled alert dialog. Same surface as Dialog — it reuses every part of it, from
 * `hlm-dialog-content` down — but it cannot be dismissed by clicking away or pressing Escape.
 *
 * Use it when abandoning the question halfway would leave something in a worse state than
 * either answer: deleting, overwriting, discarding unsaved work. For anything else, a Dialog
 * the user can walk away from is the kinder control.
 */
@Component({
	selector: 'hlm-alert-dialog',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => HlmAlertDialog),
		},
		provideCorDialogDefaultOptions({
			role: 'alertdialog',
			closeOnBackdropClick: false,
			disableClose: true,
			hasBackdrop: true,
		}),
	],
	imports: [CorDialogOverlay],
	template: `
		<cor-dialog-overlay />
		<ng-content />
	`,
	encapsulation: ViewEncapsulation.None,
	exportAs: 'hlmAlertDialog',
})
export class HlmAlertDialog extends CorAlertDialog {}
