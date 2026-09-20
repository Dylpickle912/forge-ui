import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmBadge } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The states a badge usually reports, each saying what it means in words. */
@Component({
	selector: 'app-badge-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmBadge, DocsPreview],
	template: `
		<docs-preview layout="start">
			<span hlmBadge id="badge-default">Draft</span>
			<span hlmBadge color="success">Passing</span>
			<span hlmBadge color="error">Failed</span>
			<span hlmBadge color="warning">Deprecated</span>
			<span hlmBadge color="info">Beta</span>

			<span class="h-5 w-px bg-pulsar-border-color-subtle"></span>

			<span class="inline-flex items-center gap-1.5 text-sm text-pulsar-text-color-default">
				Open issues <span hlmBadge color="primary" id="badge-count">3</span>
			</span>
		</docs-preview>
	`,
})
export class BadgeBasicExample {}
