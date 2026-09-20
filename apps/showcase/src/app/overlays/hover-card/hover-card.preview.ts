import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { HOVER_CARD_DOC } from './hover-card.api';

/**
 * Routed page for Hover Card. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `hover-card-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-hover-card-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class HoverCardPreview {
	protected readonly doc = HOVER_CARD_DOC;
}
