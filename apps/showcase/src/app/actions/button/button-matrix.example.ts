import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonVariants, HlmButton } from '@forge-ui';

type Appearance = NonNullable<ButtonVariants['appearance']>;
type Color = NonNullable<ButtonVariants['color']>;

const APPEARANCES: Appearance[] = ['flat', 'outline', 'ghost', 'link'];
const COLORS: Color[] = ['default', 'primary', 'success', 'error', 'warning', 'info'];

/** Every `appearance` × `color` compound variant, one row per colour. */
@Component({
	selector: 'app-button-matrix-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton],
	template: `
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
	`,
})
export class ButtonMatrixExample {
	protected readonly appearances = APPEARANCES;
	protected readonly colors = COLORS;
}
