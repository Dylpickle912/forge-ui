import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmAlert, HlmAlertDescription, HlmAlertIcon, HlmAlertTitle, HlmButton } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * A message that appears in response to an action, so it takes a role. Saving is polite and
 * waits for a pause; failing interrupts, because the work is at risk.
 */
@Component({
	selector: 'app-alert-live-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAlert, HlmAlertIcon, HlmAlertTitle, HlmAlertDescription, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[30rem] flex-col gap-3">
				<div class="flex flex-wrap gap-2">
					<button hlmButton appearance="outline" id="alert-save" (click)="result.set('saved')">Save</button>
					<button hlmButton appearance="outline" color="error" id="alert-fail" (click)="result.set('failed')">
						Save and fail
					</button>
					<button hlmButton appearance="ghost" (click)="result.set(null)">Clear</button>
				</div>

				@if (result() === 'saved') {
					<div hlmAlert color="success" role="status" id="alert-status">
						<span hlmAlertIcon>✓</span>
						<div class="flex flex-col gap-0.5">
							<h4 hlmAlertTitle>Saved</h4>
							<p hlmAlertDescription>Announced at the next pause — it can wait.</p>
						</div>
					</div>
				}

				@if (result() === 'failed') {
					<div hlmAlert color="error" role="alert" id="alert-assertive">
						<span hlmAlertIcon>!</span>
						<div class="flex flex-col gap-0.5">
							<h4 hlmAlertTitle>Could not save</h4>
							<p hlmAlertDescription>Announced immediately — the work is at risk.</p>
						</div>
					</div>
				}
			</div>
		</docs-preview>
	`,
})
export class AlertLiveExample {
	protected readonly result = signal<'saved' | 'failed' | null>(null);
}
