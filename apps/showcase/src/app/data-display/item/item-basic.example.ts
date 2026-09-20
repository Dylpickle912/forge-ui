import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmBadge,
	HlmItem,
	HlmItemActions,
	HlmItemContent,
	HlmItemDescription,
	HlmItemMedia,
	HlmItemTitle,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const ROWS = [
	{ icon: '◆', title: 'Deploy previews', body: 'A URL for every pull request.', state: 'On' },
	{ icon: '◇', title: 'Branch protection', body: 'Require a review before merging.', state: 'On' },
	{
		icon: '○',
		title: 'A title long enough that it has to be truncated rather than pushing the action off the row',
		body: 'The text column carries min-w-0 so this cuts instead of overflowing.',
		state: 'Off',
	},
] as const;

/** Whole rows that activate, so the directive sits on a button. */
@Component({
	selector: 'app-item-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmItem,
		HlmItemMedia,
		HlmItemContent,
		HlmItemTitle,
		HlmItemDescription,
		HlmItemActions,
		HlmBadge,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[30rem] flex-col gap-2">
				@for (row of rows; track row.title) {
					<button hlmItem appearance="outline" [interactive]="true" [id]="'item-' + $index">
						<span hlmItemMedia>{{ row.icon }}</span>
						<span hlmItemContent>
							<span hlmItemTitle>{{ row.title }}</span>
							<span hlmItemDescription>{{ row.body }}</span>
						</span>
						<span hlmItemActions>
							<span hlmBadge [color]="row.state === 'On' ? 'success' : 'default'">{{ row.state }}</span>
						</span>
					</button>
				}
			</div>
		</docs-preview>
	`,
})
export class ItemBasicExample {
	protected readonly rows = ROWS;
}
