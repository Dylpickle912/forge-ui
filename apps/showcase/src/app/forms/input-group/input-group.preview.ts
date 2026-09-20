import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { INPUT_GROUP_DOC } from './input-group.api';

/**
 * Routed page for Input Group. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `input-group-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-input-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class InputGroupPreview {
	protected readonly doc = INPUT_GROUP_DOC;
}
