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

/** Nothing exists yet, so the action creates the first one. */
@Component({
	selector: 'app-empty-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmEmpty, HlmEmptyMedia, HlmEmptyTitle, HlmEmptyDescription, HlmEmptyActions, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<div hlmEmpty appearance="outline" id="empty-basic" class="max-w-[30rem]">
				<span hlmEmptyMedia>◇</span>
				<h3 hlmEmptyTitle>No projects yet</h3>
				<p hlmEmptyDescription>
					A project groups the work that deploys together. Create one to get a build and a preview URL.
				</p>
				<div hlmEmptyActions>
					<button hlmButton color="primary">Create a project</button>
					<button hlmButton appearance="outline">Import from Git</button>
				</div>
			</div>
		</docs-preview>
	`,
})
export class EmptyBasicExample {}
