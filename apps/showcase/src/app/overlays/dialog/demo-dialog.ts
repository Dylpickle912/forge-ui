import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
	CorDialogClose,
	HlmButton,
	HlmDialogContent,
	HlmDialogFooter,
	HlmDialogHeader,
	HlmDialogTitle
} from '@forge-ui';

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
		HlmDialogHeader,
		HlmDialogFooter,
		HlmDialogTitle,
		CorDialogClose,
		HlmDialogContent
	],
	template: `
		<hlm-dialog-header>
			<h3 hlmDialogTitle>{{ data.title }}</h3>
		</hlm-dialog-header>
		<div hlmDialogContent>
			{{ data.body }}
		</div>
		<hlm-dialog-footer>
			<button hlmButton appearance="outline" corDialogClose>Cancel</button>
			<button hlmButton [color]="data.danger ? 'error' : 'primary'" corDialogClose>
				{{ data.confirm }}
			</button>
		</hlm-dialog-footer>
	`,
})
export class DemoDialog {
	protected readonly data = inject<DemoDialogData>(DIALOG_DATA);
}
