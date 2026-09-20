import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The text sizes and their square icon counterparts. */
@Component({
	selector: 'app-button-sizes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPreview],
	template: `
		<docs-preview layout="start">
			<button hlmButton color="primary" size="sm">sm · 24px</button>
			<button hlmButton color="primary">default · 32px</button>
			<button hlmButton color="primary" size="lg">lg · 40px</button>

			<span class="h-7 w-px bg-pulsar-border-color-subtle"></span>

			<button hlmButton appearance="outline" size="icon-sm" aria-label="Icon button, small">
				<span class="block size-2 rounded-[1px] bg-current"></span>
			</button>
			<button hlmButton appearance="outline" size="icon" aria-label="Icon button">
				<span class="block size-2.5 rounded-[1px] bg-current"></span>
			</button>
			<button hlmButton appearance="outline" size="icon-lg" aria-label="Icon button, large">
				<span class="block size-3 rounded-[1px] bg-current"></span>
			</button>
		</docs-preview>
	`,
})
export class ButtonSizesExample {}
