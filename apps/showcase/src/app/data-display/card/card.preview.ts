import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { CARD_DOC } from './card.api';

/**
 * Routed page for Card. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `card-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-card-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CardPreview {
	protected readonly doc = CARD_DOC;
}
