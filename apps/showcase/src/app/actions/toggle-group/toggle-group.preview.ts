import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TOGGLE_GROUP_DOC } from './toggle-group.api';

/**
 * Routed page for Toggle Group. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `toggle-group-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-toggle-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ToggleGroupPreview {
	protected readonly doc = TOGGLE_GROUP_DOC;
}
