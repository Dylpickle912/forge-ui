import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
	HlmButton,
	HlmDialogContent,
	HlmDialogDescription,
	HlmDialogFooter,
	HlmDialogHeader,
	HlmDialogService,
	HlmDialogTitle,
} from '@forge-ui';
import { CorDialogClose } from '@forge-ui/engine';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { DIALOG_DOC } from '../shared/docs-registry';

interface DemoDialogData {
	title: string;
	body: string;
	confirm: string;
	danger: boolean;
}

/**
 * The component handed to `HlmDialogService.open()`. `HlmDialogPanel` wraps it in the styled
 * surface; everything here is ordinary content plus the `corDialogClose` trigger.
 */
@Component({
	selector: 'app-demo-dialog',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmDialogContent,
		HlmDialogHeader,
		HlmDialogFooter,
		HlmDialogTitle,
		HlmDialogDescription,
		CorDialogClose,
	],
	template: `
		<hlm-dialog-content>
			<hlm-dialog-header>
				<h3 hlmDialogTitle>{{ data.title }}</h3>
				<p hlmDialogDescription>{{ data.body }}</p>
			</hlm-dialog-header>
			<hlm-dialog-footer>
				<button hlmButton appearance="outline" corDialogClose>Cancel</button>
				<button hlmButton [color]="data.danger ? 'error' : 'primary'" corDialogClose>
					{{ data.confirm }}
				</button>
			</hlm-dialog-footer>
		</hlm-dialog-content>
	`,
})
export class DemoDialog {
	protected readonly data = inject<DemoDialogData>(DIALOG_DATA);
}

@Component({
	selector: 'app-dialog-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPage, DocsPreview, DocsSection],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<button hlmButton color="primary" (click)="openStandard()">Open dialog</button>
				<button hlmButton appearance="outline" color="error" (click)="openAlert()">
					Destructive (alertdialog)
				</button>
			</docs-preview>

			<docs-section heading="dismissal">
				<docs-preview layout="start">
					<button hlmButton appearance="outline" (click)="openStandard({ closeOnBackdropClick: false })">
						Backdrop click disabled
					</button>
					<button hlmButton appearance="outline" (click)="openStandard({ disableClose: true })">
						Escape & backdrop disabled
					</button>
				</docs-preview>
			</docs-section>
		</docs-page>
	`,
})
export class DialogPage {
	private readonly dialogService = inject(HlmDialogService);

	protected readonly doc = DIALOG_DOC;

	protected openStandard(options: { closeOnBackdropClick?: boolean; disableClose?: boolean } = {}): void {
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
