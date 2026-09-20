import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmCollapsible, HlmCollapsibleContent, HlmCollapsibleTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Open from the start, and disabled. A disabled collapsible keeps whatever state it was in
 * rather than snapping shut, so nothing the user was reading disappears.
 */
@Component({
	selector: 'app-collapsible-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCollapsible, HlmCollapsibleTrigger, HlmCollapsibleContent, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-3">
				<div
					hlmCollapsible
					id="col-open"
					[open]="true"
					class="rounded-pulsar-default border border-pulsar-border-color-subtle"
				>
					<button hlmCollapsibleTrigger>
						Open from the start
						<span data-chevron aria-hidden="true">⌄</span>
					</button>
					<div hlmCollapsibleContent class="border-t border-pulsar-border-color-subtle">
						Set open to true when the detail matters more often than not.
					</div>
				</div>

				<div
					hlmCollapsible
					id="col-disabled"
					disabled
					[open]="true"
					class="rounded-pulsar-default border border-pulsar-border-color-subtle"
				>
					<button hlmCollapsibleTrigger id="col-disabled-trigger">
						Disabled, and left open
						<span data-chevron aria-hidden="true">⌄</span>
					</button>
					<div hlmCollapsibleContent class="border-t border-pulsar-border-color-subtle">
						The trigger is inert, but this stays visible.
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class CollapsibleStatesExample {}
