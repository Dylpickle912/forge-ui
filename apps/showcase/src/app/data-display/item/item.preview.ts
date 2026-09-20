import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ITEM_DOC } from './item.api';

/**
 * Routed page for Item. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `item-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-item-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ItemPreview {
	protected readonly doc = ITEM_DOC;
}
