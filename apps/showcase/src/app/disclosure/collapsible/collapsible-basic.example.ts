import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmCollapsible, HlmCollapsibleContent, HlmCollapsibleTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The chevron rotates from the trigger's data-state, so it needs no binding of its own. */
@Component({
	selector: 'app-collapsible-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCollapsible, HlmCollapsibleTrigger, HlmCollapsibleContent, DocsPreview],
	template: `
		<docs-preview>
			<div
				hlmCollapsible
				id="col-basic"
				[(open)]="open"
				class="w-full max-w-[26rem] rounded-pulsar-default border border-pulsar-border-color-subtle"
			>
				<button hlmCollapsibleTrigger id="col-trigger">
					Advanced settings
					<span data-chevron aria-hidden="true">⌄</span>
				</button>
				<div hlmCollapsibleContent id="col-content" class="border-t border-pulsar-border-color-subtle">
					Everything in here has a sensible default. Change it only if you know you need to.
				</div>
			</div>
			<span class="font-mono text-xs text-pulsar-text-color-subtle">open = {{ open() }}</span>
		</docs-preview>
	`,
})
export class CollapsibleBasicExample {
	protected readonly open = signal(false);
}
