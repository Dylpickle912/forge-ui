import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { RESIZABLE_DOC } from './resizable.api';

/**
 * Routed page for Resizable. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `resizable-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-resizable-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ResizablePreview {
	protected readonly doc = RESIZABLE_DOC;
}
