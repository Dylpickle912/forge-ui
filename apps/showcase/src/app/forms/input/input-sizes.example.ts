import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmInput } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three sizes, each paired with the button of the same size to show they align. */
@Component({
	selector: 'app-input-sizes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInput, HlmButton, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex w-full flex-col gap-3">
				<div class="flex items-center gap-2">
					<input hlmInput size="sm" placeholder="sm · 24px" class="max-w-[16rem]" />
					<button hlmButton size="sm" color="primary">Save</button>
				</div>
				<div class="flex items-center gap-2">
					<input hlmInput placeholder="default · 32px" class="max-w-[16rem]" />
					<button hlmButton color="primary">Save</button>
				</div>
				<div class="flex items-center gap-2">
					<input hlmInput size="lg" placeholder="lg · 40px" class="max-w-[16rem]" />
					<button hlmButton size="lg" color="primary">Save</button>
				</div>
			</div>
		</docs-preview>
	`,
})
export class InputSizesExample {}
