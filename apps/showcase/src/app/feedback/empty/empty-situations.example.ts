import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmButton,
	HlmEmpty,
	HlmEmptyActions,
	HlmEmptyDescription,
	HlmEmptyMedia,
	HlmEmptyTitle,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * The same component, three situations. Only the first is really "empty" — telling someone
 * "No projects" when their filter simply missed misleads them about their own data.
 */
@Component({
	selector: 'app-empty-situations-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmEmpty, HlmEmptyMedia, HlmEmptyTitle, HlmEmptyDescription, HlmEmptyActions, HlmButton, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div hlmEmpty size="sm" appearance="outline" id="empty-nothing">
				<span hlmEmptyMedia>◇</span>
				<h3 hlmEmptyTitle>No issues yet</h3>
				<p hlmEmptyDescription>Nothing has been reported on this project.</p>
				<div hlmEmptyActions>
					<button hlmButton size="sm" color="primary">Open an issue</button>
				</div>
			</div>

			<div hlmEmpty size="sm" appearance="outline" id="empty-filtered">
				<span hlmEmptyMedia>⌕</span>
				<h3 hlmEmptyTitle>No issues match “outline”</h3>
				<p hlmEmptyDescription>There are 41 issues, but none with that word in the title.</p>
				<div hlmEmptyActions>
					<button hlmButton size="sm" appearance="outline">Clear the search</button>
				</div>
			</div>

			<div hlmEmpty size="sm" appearance="outline" id="empty-failed">
				<span hlmEmptyMedia>!</span>
				<h3 hlmEmptyTitle>Could not load issues</h3>
				<p hlmEmptyDescription>The request timed out. Your issues are still there.</p>
				<div hlmEmptyActions>
					<button hlmButton size="sm" appearance="outline">Try again</button>
				</div>
			</div>
		</docs-preview>
	`,
})
export class EmptySituationsExample {}
