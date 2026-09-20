import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { RADIO_GROUP_DOC } from './radio-group.api';

/**
 * Routed page for Radio Group. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `radio-group-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-radio-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class RadioGroupPreview {
	protected readonly doc = RADIO_GROUP_DOC;
}
