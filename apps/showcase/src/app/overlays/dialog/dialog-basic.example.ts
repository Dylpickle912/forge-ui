import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HlmButton, HlmDialogService } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';
import { DemoDialog, DemoDialogData } from './demo-dialog';

/** A standard dialog and the `alertdialog` role used for destructive confirmations. */
@Component({
	selector: 'app-dialog-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<button hlmButton color="primary" (click)="openStandard()">Open dialog</button>
			<button hlmButton appearance="outline" color="error" (click)="openAlert()">
				Destructive (alertdialog)
			</button>
		</docs-preview>
	`,
})
export class DialogBasicExample {
	private readonly dialogService = inject(HlmDialogService);

	protected openStandard(): void {
		this.dialogService.open<DemoDialog, DemoDialogData>(DemoDialog, {
			contentClass: 'sm:max-w-[28rem]',
			data: {
				title: 'Rename entry point',
				body: 'This renames the secondary entry point and updates every import path across the workspace.',
				confirm: 'Rename',
				danger: false,
			},
		});
	}

	protected openAlert(): void {
		this.dialogService.open<DemoDialog, DemoDialogData>(DemoDialog, {
			role: 'alertdialog',
			contentClass: 'sm:max-w-[28rem]',
			data: {
				title: 'Delete the shell layer?',
				body: 'Removing the shell layer drops every styled directive. Components consuming the engine layer keep working.',
				confirm: 'Delete',
				danger: true,
			},
		});
	}
}
