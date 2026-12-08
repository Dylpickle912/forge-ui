import { Component, inject } from '@angular/core';
import { HlmConfirmationData, HlmConfirmationStatus } from '../interfaces/hlm-confirmation.data';
import { HlmButton } from '../../button';
import { HlmDialogContent, HlmDialogFooter, HlmDialogHeader, HlmDialogTitle } from '../../dialog';
import { BRN_DIALOG_DATA, BrnDialogClose } from '../../../brain/dialog';
import { HlmIcon } from '../../icons';

const hlmConfirmationStatusIcon: Record<HlmConfirmationStatus, string> = {
	success: 'circle-check',
	danger: 'octagon-x',
	warning: 'circle-exclamation-point',
	info: 'info',
};

const hlmConfirmationToButtonType: Record<HlmConfirmationStatus, ReturnType<HlmButton['color']>> = {
	success: 'success',
	danger: 'error',
	warning: 'warning',
	info: 'info',
};

@Component({
	selector: 'hlm-confirmation-dialog',
	imports: [
		HlmDialogTitle,
		HlmDialogContent,
		HlmDialogHeader,
		HlmDialogFooter,
		HlmButton,
		BrnDialogClose,
		HlmIcon
	],
	template: `
		<hlm-dialog-header class="grid grid-cols-[max-content_minmax(0,1fr)]">
			@if (statusIcon) {
				<hlm-icon
					[name]="statusIcon"
					[class.text-forge-success-text]="confirmationDetails.status === 'success'"
					[class.text-forge-error-text]="confirmationDetails.status === 'danger'"
					[class.text-forge-warning-text]="confirmationDetails.status === 'warning'"
					[class.text-forge-info-text]="confirmationDetails.status === 'info'"
				/>
			}
			<h3 hlmDialogTitle>{{ confirmationDetails.title }}</h3>
		</hlm-dialog-header>
		<div hlmDialogContent>{{ confirmationDetails.description }}</div>
		<hlm-dialog-footer>
			<button hlmButton appearance="outline" type="button" [brnDialogClose]="false">Cancel</button>
			<button hlmButton [color]="confirmButtonColor" type="button" [brnDialogClose]="true">Confirm</button>
		</hlm-dialog-footer>
	`
})
export class HlmConfirmationDialogComponent {
	protected readonly confirmationDetails = inject<HlmConfirmationData>(BRN_DIALOG_DATA);

	protected readonly statusIcon = this.confirmationDetails.status ? hlmConfirmationStatusIcon[this.confirmationDetails.status] : undefined;
	protected readonly confirmButtonColor: ReturnType<HlmButton['color']> | undefined = this.confirmationDetails.status ? hlmConfirmationToButtonType[this.confirmationDetails.status] ?? undefined : undefined;
}
