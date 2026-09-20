import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSeparator } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Horizontal and vertical, decorative and semantic. */
@Component({
	selector: 'app-separator-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmSeparator, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-4">
				<div>
					<h4 class="m-0 text-sm font-medium text-pulsar-text-color-strong">Forge UI</h4>
					<p class="m-0 text-sm text-pulsar-text-color-subtle">An Angular component library.</p>
				</div>

				<div hlmSeparator id="sep-decorative"></div>

				<div class="flex h-5 items-center gap-3 text-sm text-pulsar-text-color-default">
					<span>Docs</span>
					<div hlmSeparator orientation="vertical" id="sep-vertical"></div>
					<span>Source</span>
					<div hlmSeparator orientation="vertical"></div>
					<span>Licence</span>
				</div>

				<div hlmSeparator [decorative]="false" id="sep-semantic"></div>

				<p class="m-0 text-xs text-pulsar-text-color-subtle">
					The rule above is semantic — it separates the description from the actions.
				</p>
			</div>
		</docs-preview>
	`,
})
export class SeparatorBasicExample {}
