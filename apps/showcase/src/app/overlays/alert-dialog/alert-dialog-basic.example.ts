import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
	HlmAlertDialog,
	HlmButton,
	HlmDialogContent,
	HlmDialogDescription,
	HlmDialogFooter,
	HlmDialogHeader,
	HlmDialogTitle,
} from '@forge-ui';
import { BrnAlertDialogContent, BrnDialogClose, BrnDialogTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Try clicking the backdrop or pressing Escape — neither dismisses it. The only ways out are
 * the two buttons.
 */
@Component({
	selector: 'app-alert-dialog-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmAlertDialog,
		HlmButton,
		HlmDialogContent,
		HlmDialogHeader,
		HlmDialogFooter,
		HlmDialogTitle,
		HlmDialogDescription,
		BrnDialogTrigger,
		BrnDialogClose,
		BrnAlertDialogContent,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<hlm-alert-dialog #confirm>
					<hlm-dialog-content *brnAlertDialogContent id="ad-panel" class="sm:max-w-[26rem]">
						<hlm-dialog-header>
							<h3 hlmDialogTitle>Delete this workspace?</h3>
							<p hlmDialogDescription>
								Every project in it is deleted too, along with its history. This cannot be undone.
							</p>
						</hlm-dialog-header>
						<hlm-dialog-footer>
							<button hlmButton appearance="outline" id="ad-cancel" brnDialogClose (click)="answer('Kept')">
								Keep it
							</button>
							<button hlmButton color="error" id="ad-confirm" brnDialogClose (click)="answer('Deleted')">
								Delete
							</button>
						</hlm-dialog-footer>
					</hlm-dialog-content>
				</hlm-alert-dialog>

				<button hlmButton color="error" id="ad-trigger" [brnDialogTriggerFor]="confirm">
					Delete workspace
				</button>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">answer = {{ last() }}</span>
			</div>
		</docs-preview>
	`,
})
export class AlertDialogBasicExample {
	protected readonly last = signal('—');

	protected answer(value: string): void {
		this.last.set(value);
	}
}
