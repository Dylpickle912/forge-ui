import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmButtonGroup } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Loose spacing, a vertical run, and a joined group at each size. */
@Component({
	selector: 'app-button-group-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButtonGroup, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full flex-col items-start gap-6">
				<div class="flex flex-col gap-2">
					<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">loose</span>
					<div hlmButtonGroup appearance="loose" id="bg-loose">
						<button hlmButton appearance="outline">Cancel</button>
						<button hlmButton color="primary">Save</button>
					</div>
				</div>

				<div class="flex flex-col gap-2">
					<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">vertical</span>
					<div hlmButtonGroup orientation="vertical" id="bg-vertical" role="group" aria-label="Move">
						<button hlmButton appearance="outline" id="bg-up">Move up</button>
						<button hlmButton appearance="outline">Move down</button>
						<button hlmButton appearance="outline">Send to back</button>
					</div>
				</div>

				<div class="flex flex-col gap-2">
					<span class="text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">sizes</span>
					<div class="flex flex-col items-start gap-2">
						<div hlmButtonGroup>
							<button hlmButton appearance="outline" size="sm">One</button>
							<button hlmButton appearance="outline" size="sm">Two</button>
							<button hlmButton appearance="outline" size="sm">Three</button>
						</div>
						<div hlmButtonGroup>
							<button hlmButton appearance="outline">One</button>
							<button hlmButton appearance="outline">Two</button>
							<button hlmButton appearance="outline">Three</button>
						</div>
						<div hlmButtonGroup>
							<button hlmButton appearance="outline" size="lg">One</button>
							<button hlmButton appearance="outline" size="lg">Two</button>
							<button hlmButton appearance="outline" size="lg">Three</button>
						</div>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class ButtonGroupVariantsExample {}
