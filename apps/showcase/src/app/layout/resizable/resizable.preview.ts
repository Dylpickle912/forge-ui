import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { RESIZABLE_DOC } from './resizable.api';
import { ResizableBasicExample } from './resizable-basic.example';
import { ResizableVerticalExample } from './resizable-vertical.example';

/** Routed page for Resizable: the examples here, then everything from `resizable.api.ts`. */
@Component({
	selector: 'app-resizable-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ResizableBasicExample, ResizableVerticalExample],
	template: `
		<docs-page [doc]="doc">
			<app-resizable-basic-example />

			<docs-section heading="vertical">
				<app-resizable-vertical-example />
			</docs-section>
		</docs-page>
	`,
})
export class ResizablePreview {
	protected readonly doc = RESIZABLE_DOC;
}
