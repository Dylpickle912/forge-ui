import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { BADGE_DOC } from './badge.api';

/**
 * Routed page for Badge. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `badge-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-badge-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class BadgePreview {
	protected readonly doc = BADGE_DOC;
}
