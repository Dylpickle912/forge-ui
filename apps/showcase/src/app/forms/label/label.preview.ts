import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { LABEL_DOC } from './label.api';

/**
 * Routed page for Label. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `label-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-label-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class LabelPreview {
	protected readonly doc = LABEL_DOC;
}
