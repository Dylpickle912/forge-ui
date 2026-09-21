import { Component, forwardRef } from '@angular/core';
import { BrnDialog, BrnSheet, BrnSheetOverlay } from '../../../brain';
import { provideBrnDialogDefaultOptions } from '../../../brain/dialog/brn-dialog-token';

@Component({
	selector: 'hlm-sheet',
	providers: [
		{
			provide: BrnDialog,
			useExisting: forwardRef(() => BrnSheet)
		},
		{
			provide: BrnSheet,
			useExisting: forwardRef(() => HlmSheet)
		},
		provideBrnDialogDefaultOptions({})
	],
	imports: [
		BrnSheetOverlay
	],
	template: `
		<brn-sheet-overlay />
		<ng-content />
	`,
	exportAs: 'hlmSheet'
})
export class HlmSheet extends BrnSheet {}
