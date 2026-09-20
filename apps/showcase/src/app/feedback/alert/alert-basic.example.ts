import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAlert, HlmAlertDescription, HlmAlertIcon, HlmAlertTitle } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const ALERTS = [
	{ color: 'default', icon: '•', title: 'Nothing to report', body: 'All checks have passed on this branch.' },
	{ color: 'info', icon: 'i', title: 'Previews are enabled', body: 'Every pull request gets its own URL.' },
	{ color: 'success', icon: '✓', title: 'Deployed', body: 'Version 0.1.0 is live in production.' },
	{ color: 'warning', icon: '!', title: 'Approaching your limit', body: '18,402 of 20,000 requests used this month.' },
	{ color: 'error', icon: '!', title: 'Deploy failed', body: 'The build step exited with code 1.' },
] as const;

/** The five tints. All of these are page content, so none takes a role. */
@Component({
	selector: 'app-alert-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAlert, HlmAlertIcon, HlmAlertTitle, HlmAlertDescription, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[30rem] flex-col gap-3">
				@for (alert of alerts; track alert.color) {
					<div hlmAlert [color]="alert.color" [id]="'alert-' + alert.color">
						<span hlmAlertIcon>{{ alert.icon }}</span>
						<div class="flex flex-col gap-0.5">
							<h4 hlmAlertTitle>{{ alert.title }}</h4>
							<p hlmAlertDescription>{{ alert.body }}</p>
						</div>
					</div>
				}
			</div>
		</docs-preview>
	`,
})
export class AlertBasicExample {
	protected readonly alerts = ALERTS;
}
