import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmButton,
	HlmCard,
	HlmCardContent,
	HlmCardDescription,
	HlmCardFooter,
	HlmCardHeader,
	HlmCardTitle,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The full anatomy: header, content, footer. */
@Component({
	selector: 'app-card-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmCard,
		HlmCardHeader,
		HlmCardTitle,
		HlmCardDescription,
		HlmCardContent,
		HlmCardFooter,
		HlmButton,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div hlmCard id="card-basic" class="max-w-[22rem]">
				<div hlmCardHeader>
					<h3 hlmCardTitle>Deploy previews</h3>
					<p hlmCardDescription>A URL for every pull request.</p>
				</div>
				<div hlmCardContent>
					Previews are built on every push and torn down when the branch merges, so nothing lingers.
				</div>
				<div hlmCardFooter>
					<button hlmButton appearance="outline">Learn more</button>
					<button hlmButton color="primary">Enable</button>
				</div>
			</div>
		</docs-preview>
	`,
})
export class CardBasicExample {}
