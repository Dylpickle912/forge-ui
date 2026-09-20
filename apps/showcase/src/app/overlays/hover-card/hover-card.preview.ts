import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { HOVER_CARD_DOC } from './hover-card.api';
import { HoverCardBasicExample } from './hover-card-basic.example';

/** Routed page for Hover Card: the example here, then everything from `hover-card.api.ts`. */
@Component({
	selector: 'app-hover-card-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, HoverCardBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-hover-card-basic-example />
		</docs-page>
	`,
})
export class HoverCardPreview {
	protected readonly doc = HOVER_CARD_DOC;
}
