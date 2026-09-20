import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmCard, HlmCardContent, HlmCardHeader, HlmCardTitle } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three appearances, side by side so the footers line up despite uneven bodies. */
@Component({
	selector: 'app-card-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div hlmCard id="card-outline">
				<div hlmCardHeader><h3 hlmCardTitle>outline</h3></div>
				<div hlmCardContent>Bordered. The default.</div>
			</div>

			<div hlmCard appearance="raised" id="card-raised">
				<div hlmCardHeader><h3 hlmCardTitle>raised</h3></div>
				<div hlmCardContent>Bordered with a shadow, for a card that floats above the page.</div>
			</div>

			<div hlmCard appearance="ghost" id="card-ghost">
				<div hlmCardHeader><h3 hlmCardTitle>ghost</h3></div>
				<div hlmCardContent>No border, no shadow — grouping only.</div>
			</div>

			<div hlmCard padding="none" id="card-bleed" class="overflow-hidden">
				<div class="h-20 bg-pulsar-primary-background-transparent"></div>
				<div class="flex flex-col gap-1 p-4">
					<h3 hlmCardTitle>padding="none"</h3>
					<p class="m-0 text-sm text-pulsar-text-color-subtle">For a full-bleed image above the text.</p>
				</div>
			</div>
		</docs-preview>
	`,
})
export class CardVariantsExample {}
