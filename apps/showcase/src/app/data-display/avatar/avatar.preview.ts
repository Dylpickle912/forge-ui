import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { AVATAR_DOC } from './avatar.api';

/**
 * Routed page for Avatar. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `avatar-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-avatar-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class AvatarPreview {
	protected readonly doc = AVATAR_DOC;
}
