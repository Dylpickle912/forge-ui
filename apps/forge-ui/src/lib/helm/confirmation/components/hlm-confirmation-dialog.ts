import { Component, inject } from '@angular/core';
import {
	BRN_DIALOG_DATA,
	BrnDialogClose,
	HlmButton,
	HlmDialogContent,
	HlmDialogFooter,
	HlmDialogHeader,
	HlmDialogTitle
} from '@forge-ui';
import { HlmConfirmationDialogData } from '../interfaces/hlm-confirmation-dialog.data';

@Component({
	selector: 'hlm-confirmation-dialog',
	imports: [
		HlmDialogTitle,
		HlmDialogContent,
		HlmDialogHeader,
		HlmDialogFooter,
		HlmButton,
		BrnDialogClose
	],
	template: `
		<hlm-dialog-header>
			<h3 hlmDialogTitle>{{ confirmationDetails.title }}</h3>
		</hlm-dialog-header>
		<div hlmDialogContent>{{ confirmationDetails.description }}</div>
		<hlm-dialog-footer>
			<button hlmButton appearance="outline" type="button" [brnDialogClose]="false">Cancel</button>
			<button hlmButton color="primary" type="button" [brnDialogClose]="true">Confirm</button>
		</hlm-dialog-footer>
	`
})
export class HlmConfirmationDialogComponent {
	protected readonly confirmationDetails = inject<HlmConfirmationDialogData>(BRN_DIALOG_DATA);
}
