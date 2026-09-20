import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatar, HlmAvatarFallback, HlmHoverCardContent } from '@forge-ui';
import { CorHoverCard, CorHoverCardContent, CorHoverCardTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Hover the link, then move onto the card — it stays open, so the link inside is reachable.
 * Tabbing to the trigger opens it straight away.
 */
@Component({
	selector: 'app-hover-card-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmHoverCardContent,
		HlmAvatar,
		HlmAvatarFallback,
		CorHoverCard,
		CorHoverCardContent,
		CorHoverCardTrigger,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<cor-hover-card #card side="bottom" align="start" [sideOffset]="6">
				<div hlmHoverCardContent *corHoverCardContent id="hc-panel">
					<div class="flex items-center gap-2.5">
						<span hlmAvatar size="sm" role="img" aria-label="Ada Lovelace">
							<span hlmAvatarFallback>AL</span>
						</span>
						<div class="flex flex-col">
							<strong class="text-sm text-pulsar-text-color-strong">Ada Lovelace</strong>
							<span class="text-xs text-pulsar-text-color-subtle">&#64;ada</span>
						</div>
					</div>
					<p class="m-0 text-xs text-pulsar-text-color-subtle">
						Wrote the first algorithm intended to be carried out by a machine.
					</p>
					<a id="hc-link" href="#/overview" class="text-xs text-pulsar-primary-text hover:underline">
						See profile →
					</a>
				</div>
			</cor-hover-card>

			<p class="m-0 text-sm text-pulsar-text-color-default">
				Reviewed by
				<a
					[corHoverCardTrigger]="card"
					id="hc-trigger"
					href="#/overview"
					class="text-pulsar-primary-text no-underline hover:underline"
					>&#64;ada</a
				>
				two days ago.
			</p>
		</docs-preview>
	`,
})
export class HoverCardBasicExample {}
