import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { ITEM_DOC } from './item.api';
import { ItemBasicExample } from './item-basic.example';
import { ItemDividedExample } from './item-divided.example';

/** Routed page for Item: the examples here, then everything from `item.api.ts`. */
@Component({
	selector: 'app-item-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ItemBasicExample, ItemDividedExample],
	template: `
		<docs-page [doc]="doc">
			<app-item-basic-example />

			<docs-section heading="when only parts of the row activate">
				<app-item-divided-example />
			</docs-section>
		</docs-page>
	`,
})
export class ItemPreview {
	protected readonly doc = ITEM_DOC;
}
