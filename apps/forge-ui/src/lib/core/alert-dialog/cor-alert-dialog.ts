import { Component, forwardRef, ViewEncapsulation } from '@angular/core';
import { CorDialog } from '../dialog';
import { provideCorDialogDefaultOptions } from '../dialog/cor-dialog-token';

/**
 * Headless alert dialog: a dialog that will not let itself be dismissed by accident.
 *
 * The difference from Dialog is entirely in the defaults, and they are the point of the
 * component. An alert dialog interrupts to ask something consequential, so the two ways of
 * leaving without answering — clicking the backdrop and pressing Escape — are both off. The
 * user has to choose one of the buttons.
 *
 * `role="alertdialog"` also changes how it is announced: assistive tech reads the description
 * immediately on open rather than waiting to be asked, because the point is that you read it.
 *
 * Any of this can be turned back on per instance, but reaching for that usually means a plain
 * Dialog was the right component.
 */
@Component({
	selector: 'cor-alert-dialog',
	template: '<ng-content />',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorAlertDialog),
		},
		provideCorDialogDefaultOptions({
			role: 'alertdialog',
			closeOnBackdropClick: false,
			disableClose: true,
			hasBackdrop: true,
		}),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'corAlertDialog',
})
export class CorAlertDialog extends CorDialog {}
