import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { CARD_DOC } from './card.api';
import { CardBasicExample } from './card-basic.example';
import { CardVariantsExample } from './card-variants.example';

/** Routed page for Card: the examples here, then everything from `card.api.ts`. */
@Component({
	selector: 'app-card-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, CardBasicExample, CardVariantsExample],
	template: `
		<docs-page [doc]="doc">
			<app-card-basic-example />

			<docs-section heading="appearance & padding">
				<app-card-variants-example />
			</docs-section>
		</docs-page>
	`,
})
export class CardPreview {
	protected readonly doc = CARD_DOC;
}
