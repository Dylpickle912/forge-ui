import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonVariants, HlmButton } from '@forge-ui';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { BUTTON_DOC } from '../shared/docs-registry';

type Appearance = NonNullable<ButtonVariants['appearance']>;
type Color = NonNullable<ButtonVariants['color']>;

const APPEARANCES: Appearance[] = ['flat', 'outline', 'ghost', 'link'];
const COLORS: Color[] = ['default', 'primary', 'success', 'error', 'warning', 'info'];

@Component({
	selector: 'app-button-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPage, DocsPreview, DocsSection],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<button hlmButton color="primary">Primary</button>
				<button hlmButton appearance="outline">Outline</button>
				<button hlmButton appearance="ghost">Ghost</button>
				<button hlmButton appearance="link" color="primary">Link</button>
				<button hlmButton color="primary" disabled>Disabled</button>
			</docs-preview>

			<docs-section heading="appearance × color">
				<div class="overflow-x-auto rounded-pulsar-default border border-pulsar-border-color-subtle">
					<div class="min-w-[520px]">
						<div
							class="grid grid-cols-[96px_repeat(4,1fr)] gap-3 border-b border-pulsar-border-color-subtle bg-pulsar-background-color-subtle px-4 py-3 text-[11px] tracking-[0.08em] uppercase text-pulsar-text-color-subtle"
						>
							<span></span>
							@for (appearance of appearances; track appearance) {
								<span>{{ appearance }}</span>
							}
						</div>
						@for (color of colors; track color) {
							<div
								class="grid grid-cols-[96px_repeat(4,1fr)] items-center gap-3 border-b border-pulsar-border-color-subtle px-4 py-2.5 last:border-b-0"
							>
								<span class="font-mono text-xs text-pulsar-text-color-subtle">{{ color }}</span>
								@for (appearance of appearances; track appearance) {
									<button hlmButton size="sm" [appearance]="appearance" [color]="color">
										{{ appearance }}
									</button>
								}
							</div>
						}
					</div>
				</div>
			</docs-section>

			<docs-section heading="sizes">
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
			</docs-section>

			<docs-section heading="states">
				<docs-preview layout="start">
					<button hlmButton color="primary">Enabled</button>
					<button hlmButton color="primary" disabled>Disabled</button>
					<button hlmButton appearance="outline" color="error" aria-invalid="true">Invalid</button>
					<a hlmButton appearance="link" color="primary" href="#/button">Anchor</a>
				</docs-preview>
			</docs-section>
		</docs-page>
	`,
})
export class ButtonPage {
	protected readonly doc = BUTTON_DOC;
	protected readonly appearances = APPEARANCES;
	protected readonly colors = COLORS;
}
