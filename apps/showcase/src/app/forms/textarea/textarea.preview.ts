import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TEXTAREA_DOC } from './textarea.api';
import { TextareaBasicExample } from './textarea-basic.example';
import { TextareaAutoResizeExample } from './textarea-auto-resize.example';
import { TextareaStatesExample } from './textarea-states.example';

/** Routed page for Textarea: the examples here, then everything from `textarea.api.ts`. */
@Component({
	selector: 'app-textarea-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, TextareaBasicExample, TextareaAutoResizeExample, TextareaStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-textarea-basic-example />

			<docs-section heading="auto resize">
				<app-textarea-auto-resize-example />
			</docs-section>

			<docs-section heading="states">
				<app-textarea-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class TextareaPreview {
	protected readonly doc = TEXTAREA_DOC;
}
