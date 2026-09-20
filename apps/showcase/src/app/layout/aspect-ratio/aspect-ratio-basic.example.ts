import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAspectRatio } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const RATIOS = ['16 / 9', '4 / 3', '1', '3 / 4'];

/** The same image at four ratios, cropped to fit each rather than distorted. */
@Component({
	selector: 'app-aspect-ratio-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAspectRatio, DocsPreview],
	template: `
		<docs-preview layout="grid">
			@for (ratio of ratios; track ratio) {
				<div class="flex flex-col gap-1.5">
					<span class="font-mono text-xs text-pulsar-text-color-subtle">{{ ratio }}</span>
					<div
						[hlmAspectRatio]="ratio"
						[id]="'ar-' + ratio.replace(' / ', '-')"
						class="rounded-pulsar-default border border-pulsar-border-color-subtle"
					>
						<img [src]="image" alt="" />
					</div>
				</div>
			}
		</docs-preview>
	`,
})
export class AspectRatioBasicExample {
	protected readonly ratios = RATIOS;

	/** Inline, so the page needs no network and the example cannot rot. */
	protected readonly image =
		'data:image/svg+xml;utf8,' +
		encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
				<defs>
					<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stop-color="#615fff"/>
						<stop offset="100%" stop-color="#1b855e"/>
					</linearGradient>
				</defs>
				<rect width="160" height="160" fill="url(#g)"/>
				<circle cx="80" cy="80" r="34" fill="rgba(255,255,255,0.35)"/>
			</svg>`,
		);
}
