import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { INPUT_DOC } from './input.api';

/**
 * Routed page for Input. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `input-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-input-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class InputPreview {
	protected readonly doc = INPUT_DOC;
}
