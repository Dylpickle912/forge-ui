import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { AVATAR_DOC } from './avatar.api';
import { AvatarBasicExample } from './avatar-basic.example';
import { AvatarSizesExample } from './avatar-sizes.example';

/** Routed page for Avatar: the examples here, then everything from `avatar.api.ts`. */
@Component({
	selector: 'app-avatar-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, AvatarBasicExample, AvatarSizesExample],
	template: `
		<docs-page [doc]="doc">
			<app-avatar-basic-example />

			<docs-section heading="sizes & stacking">
				<app-avatar-sizes-example />
			</docs-section>
		</docs-page>
	`,
})
export class AvatarPreview {
	protected readonly doc = AVATAR_DOC;
}
