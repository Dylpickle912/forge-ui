import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { BRN_ALERT_DIALOG_DEFAULT_OPTIONS, OreAlertDialog } from '@forge-ui/ore/alert-dialog';
import { OreDialog, provideOreDialogDefaultOptions } from '@forge-ui/ore/dialog';
import { FrgAlertDialogOverlay } from './frg-alert-dialog-overlay';

@Component({
	selector: 'frg-alert-dialog',
	exportAs: 'frgAlertDialog',
	imports: [FrgAlertDialogOverlay],
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => FrgAlertDialog),
		},
		provideOreDialogDefaultOptions({
			...BRN_ALERT_DIALOG_DEFAULT_OPTIONS,
		}),
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<frg-alert-dialog-overlay />
		<ng-content />
	`,
})
export class FrgAlertDialog extends OreAlertDialog {}
