import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmBadge, type BadgeVariants } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const APPEARANCES: NonNullable<BadgeVariants['appearance']>[] = ['subtle', 'flat', 'outline'];
const COLORS: NonNullable<BadgeVariants['color']>[] = ['default', 'primary', 'success', 'error', 'warning', 'info'];

/** Every appearance against every colour. */
@Component({
	selector: 'app-badge-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmBadge, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col gap-3">
				@for (appearance of appearances; track appearance) {
					<div class="flex flex-wrap items-center gap-2">
						<span class="w-16 font-mono text-xs text-pulsar-text-color-subtle">{{ appearance }}</span>
						@for (color of colors; track color) {
							<span hlmBadge [appearance]="appearance" [color]="color">{{ color }}</span>
						}
					</div>
				}
			</div>
		</docs-preview>
	`,
})
export class BadgeVariantsExample {
	protected readonly appearances = APPEARANCES;
	protected readonly colors = COLORS;
}
