import { Component, forwardRef, ViewEncapsulation } from '@angular/core';
import { CorDialog, CorDialogOverlay } from '../../../engine';
import { provideCorDialogDefaultOptions } from '../../../engine/dialog/cor-dialog-token';

@Component({
	selector: 'hlm-dialog',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => HlmDialog),
		},
		provideCorDialogDefaultOptions({}),
	],
	imports: [
		CorDialogOverlay
	],
	template: `
		<cor-dialog-overlay />
		<ng-content />
	`,
	encapsulation: ViewEncapsulation.None,
	exportAs: 'hlmDialog',
})
export class HlmDialog extends CorDialog {

}
