import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { BUTTON_GROUP_DOC } from './button-group.api';

/**
 * Routed page for Button Group. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `button-group-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-button-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ButtonGroupPreview {
	protected readonly doc = BUTTON_GROUP_DOC;
}
