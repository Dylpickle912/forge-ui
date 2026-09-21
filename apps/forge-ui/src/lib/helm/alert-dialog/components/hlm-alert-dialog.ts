import { Component, forwardRef, ViewEncapsulation } from '@angular/core';
import { BrnDialog, BrnDialogOverlay } from '../../../brain';
import { BrnAlertDialog } from '../../../brain/alert-dialog/brn-alert-dialog';
import { provideBrnDialogDefaultOptions } from '../../../brain/dialog/brn-dialog-token';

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
			provide: BrnDialog,
			useExisting: forwardRef(() => HlmAlertDialog),
		},
		provideBrnDialogDefaultOptions({
			role: 'alertdialog',
			closeOnBackdropClick: false,
			disableClose: true,
			hasBackdrop: true,
		}),
	],
	imports: [BrnDialogOverlay],
	template: `
		<brn-dialog-overlay />
		<ng-content />
	`,
	encapsulation: ViewEncapsulation.None,
	exportAs: 'hlmAlertDialog',
})
export class HlmAlertDialog extends BrnAlertDialog {}
