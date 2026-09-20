import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmButton,
	HlmItem,
	HlmItemActions,
	HlmItemContent,
	HlmItemDescription,
	HlmItemTitle,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const ISSUES = [
	{ id: 412, title: 'Focus outline missing on the menu items', opened: 'Opened 2 days ago' },
	{ id: 408, title: 'Calendar skips February when paging from the 31st', opened: 'Opened 5 days ago' },
	{ id: 401, title: 'Backdrop click dismisses the alert dialog', opened: 'Opened a week ago' },
] as const;

/**
 * Only parts of each row activate — the title is a link and there is a menu button at the end
 * — so the row itself stays plain rather than becoming a button containing buttons.
 */
@Component({
	selector: 'app-item-divided-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmItem, HlmItemContent, HlmItemTitle, HlmItemDescription, HlmItemActions, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<ul
				class="m-0 flex w-full max-w-[30rem] list-none flex-col rounded-pulsar-default border border-pulsar-border-color-subtle p-0"
			>
				@for (issue of issues; track issue.id) {
					<li hlmItem appearance="divided" [id]="'issue-' + issue.id">
						<span hlmItemContent>
							<a
								hlmItemTitle
								href="#/overview"
								class="text-pulsar-text-color-strong no-underline hover:underline"
							>
								{{ issue.title }}
							</a>
							<span hlmItemDescription>#{{ issue.id }} · {{ issue.opened }}</span>
						</span>
						<span hlmItemActions>
							<button hlmButton appearance="ghost" size="icon-sm" [attr.aria-label]="'Actions for #' + issue.id">
								⋯
							</button>
						</span>
					</li>
				}
			</ul>
		</docs-preview>
	`,
})
export class ItemDividedExample {
	protected readonly issues = ISSUES;
}
