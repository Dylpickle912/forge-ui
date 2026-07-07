import { Directive, forwardRef } from '@angular/core';
import { OreDialog, type OreDialogDefaultOptions, provideOreDialogDefaultOptions } from '@forge-ui/ore/dialog';

export const BRN_ALERT_DIALOG_DEFAULT_OPTIONS: Partial<OreDialogDefaultOptions> = {
	disableClose: true,
	role: 'alertdialog',
};

@Directive({
	selector: '[oreAlertDialog],ore-alert-dialog',
	exportAs: 'oreAlertDialog',
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => OreAlertDialog),
		},
		provideOreDialogDefaultOptions(BRN_ALERT_DIALOG_DEFAULT_OPTIONS),
	],
})
export class OreAlertDialog extends OreDialog {}
