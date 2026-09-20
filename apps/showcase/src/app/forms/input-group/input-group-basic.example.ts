import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInputGroup, HlmInputGroupAddon, HlmInputGroupButton, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Focus the input — the outline is drawn around the whole field, not just the middle. */
@Component({
	selector: 'app-input-group-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInputGroup, HlmInputGroupAddon, HlmInputGroupButton, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[24rem] flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<label hlmLabel for="ig-price">Price</label>
					<div hlmInputGroup id="ig-price-group">
						<span hlmInputGroupAddon aria-hidden="true">£</span>
						<input id="ig-price" type="number" placeholder="0.00" />
						<span hlmInputGroupAddon>per month</span>
					</div>
				</div>

				<div class="flex flex-col gap-1.5">
					<label hlmLabel for="ig-search">Search</label>
					<div hlmInputGroup id="ig-search-group">
						<input id="ig-search" placeholder="Search components" />
						<button hlmInputGroupButton id="ig-search-button">Search</button>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class InputGroupBasicExample {}
