import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TEXTAREA_DOC } from './textarea.api';

/**
 * Routed page for Textarea. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `textarea-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-textarea-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TextareaPreview {
	protected readonly doc = TEXTAREA_DOC;
}
