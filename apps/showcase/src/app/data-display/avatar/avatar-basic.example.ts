import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatar, HlmAvatarFallback, HlmAvatarImage } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * A working image, a broken URL and no image at all. The second and third both land on the
 * fallback — one after failing, one without ever trying.
 */
@Component({
	selector: 'app-avatar-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmAvatar, HlmAvatarImage, HlmAvatarFallback, DocsPreview],
	template: `
		<docs-preview layout="start">
			<span hlmAvatar id="av-loaded" role="img" aria-label="Ada Lovelace">
				<img hlmAvatarImage [src]="portrait" alt="" />
				<span hlmAvatarFallback>AL</span>
			</span>

			<span hlmAvatar id="av-broken" role="img" aria-label="Grace Hopper">
				<img hlmAvatarImage src="/does-not-exist.png" alt="" />
				<span hlmAvatarFallback>GH</span>
			</span>

			<span hlmAvatar id="av-none" role="img" aria-label="Katherine Johnson">
				<span hlmAvatarFallback>KJ</span>
			</span>

			<span hlmAvatar id="av-square" shape="square" role="img" aria-label="Acme Corp">
				<span hlmAvatarFallback>AC</span>
			</span>
		</docs-preview>
	`,
})
export class AvatarBasicExample {
	/** Inline so the example needs no network and cannot rot. */
	protected readonly portrait =
		'data:image/svg+xml;utf8,' +
		encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
				<rect width="64" height="64" fill="#615fff"/>
				<circle cx="32" cy="25" r="11" fill="#fff"/>
				<path d="M10 64c0-13 10-20 22-20s22 7 22 20z" fill="#fff"/>
			</svg>`,
		);
}
