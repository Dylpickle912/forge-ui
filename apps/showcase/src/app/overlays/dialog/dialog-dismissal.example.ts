import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HlmButton, HlmDialogService } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';
import { DemoDialog, DemoDialogData } from './demo-dialog';

/** Narrowing the ways out of a dialog: no backdrop click, or no escape either. */
@Component({
	selector: 'app-dialog-dismissal-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPreview],
	template: `
		<docs-preview layout="start">
			<button hlmButton appearance="outline" (click)="open({ closeOnBackdropClick: false })">
				Backdrop click disabled
			</button>
			<button hlmButton appearance="outline" (click)="open({ disableClose: true, closeOnBackdropClick: false })">Escape & backdrop disabled</button>
		</docs-preview>
	`,
})
export class DialogDismissalExample {
	private readonly dialogService = inject(HlmDialogService);

	protected open(options: { closeOnBackdropClick?: boolean; disableClose?: boolean }): void {
		this.dialogService.open<DemoDialog, DemoDialogData>(DemoDialog, {
			...options,
			contentClass: 'sm:max-w-[28rem]',
			data: {
				title: 'Rename entry point',
				body: 'This renames the secondary entry point and updates every import path across the workspace.',
				confirm: 'Rename',
				danger: false,
			},
		});
	}
}
