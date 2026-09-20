import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
	HlmButton,
	HlmDialogContent,
	HlmDialogDescription,
	HlmDialogFooter,
	HlmDialogHeader,
	HlmDialogTitle,
} from '@forge-ui';
import { CorDialogClose } from '@forge-ui';

export interface DemoDialogData {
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
