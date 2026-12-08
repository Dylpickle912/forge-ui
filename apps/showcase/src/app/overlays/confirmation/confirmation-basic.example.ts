import { Component, inject } from '@angular/core';
import { HlmButton, HlmConfirmationService } from '@forge-ui';

@Component({
	selector: 'app-confirmation-basic-example',
	imports: [
		HlmButton
	],
	template: `
		<button hlmButton (click)="confirm()">Confirm</button>
	`
})
export class ConfirmationBasicExample {
	private readonly hlmConfirmationService = inject(HlmConfirmationService);

	protected confirm(): void {
		this.hlmConfirmationService.getConfirmation({
			title: 'Test Confirmation',
			description: 'Are you sure you want to continue?',
			status: 'success'
		}).subscribe();
	}
}
