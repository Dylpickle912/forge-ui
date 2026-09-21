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
 * One button instead of two, for something that has already happened and only needs reading.
 * With no way to dismiss it, a single acknowledgement is still a real answer.
 */
@Component({
	selector: 'app-alert-dialog-acknowledge-example',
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
				<hlm-alert-dialog #notice>
					<hlm-dialog-content *brnAlertDialogContent id="ack-panel" class="sm:max-w-[24rem]">
						<hlm-dialog-header>
							<h3 hlmDialogTitle>Your session expired</h3>
							<p hlmDialogDescription>
								You were signed out after 30 minutes of inactivity. Anything unsaved on this page is
								gone.
							</p>
						</hlm-dialog-header>
						<hlm-dialog-footer>
							<button hlmButton color="primary" id="ack-ok" brnDialogClose (click)="acknowledge()">
								Sign in again
							</button>
						</hlm-dialog-footer>
					</hlm-dialog-content>
				</hlm-alert-dialog>

				<button hlmButton appearance="outline" id="ack-trigger" [brnDialogTriggerFor]="notice">
					Show notice
				</button>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">acknowledged = {{ seen() }}</span>
			</div>
		</docs-preview>
	`,
})
export class AlertDialogAcknowledgeExample {
	protected readonly seen = signal(false);

	protected acknowledge(): void {
		this.seen.set(true);
	}
}
