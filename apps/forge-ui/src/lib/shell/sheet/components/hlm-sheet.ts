import { Component, forwardRef } from '@angular/core';
import { CorDialog, CorSheet, CorSheetOverlay } from '../../../engine';
import { provideCorDialogDefaultOptions } from '../../../engine/dialog/cor-dialog-token';

@Component({
	selector: 'hlm-sheet',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorSheet)
		},
		{
			provide: CorSheet,
			useExisting: forwardRef(() => HlmSheet)
		},
		provideCorDialogDefaultOptions({})
	],
	imports: [
		CorSheetOverlay
	],
	template: `
		<cor-sheet-overlay />
		<ng-content />
	`,
	exportAs: 'hlmSheet'
})
export class HlmSheet extends CorSheet {}
