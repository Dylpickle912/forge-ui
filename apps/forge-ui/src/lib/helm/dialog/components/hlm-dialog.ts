import { Component, forwardRef, ViewEncapsulation } from '@angular/core';
import { BrnDialog, BrnDialogOverlay } from '../../../brain';
import { provideBrnDialogDefaultOptions } from '../../../brain/dialog/brn-dialog-token';

@Component({
	selector: 'hlm-dialog',
	providers: [
		{
			provide: BrnDialog,
			useExisting: forwardRef(() => HlmDialog),
		},
		provideBrnDialogDefaultOptions({}),
	],
	imports: [
		BrnDialogOverlay
	],
	template: `
		<brn-dialog-overlay />
		<ng-content />
	`,
	encapsulation: ViewEncapsulation.None,
	exportAs: 'hlmDialog',
})
export class HlmDialog extends BrnDialog {

}
